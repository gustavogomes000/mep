import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const supabaseUrl = 'https://chubiwxlokwiwsyjbpan.supabase.co';
const serviceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNodWJpd3hsb2t3aXdzeWpicGFuIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MTE1OTg4OSwiZXhwIjoyMDk2NzM1ODg5fQ.XuazAtCd0TQoAVdd_IhIA-pcm0Pm8gx7yT_Xw7sA9gY';

const supabase = createClient(supabaseUrl, serviceRoleKey);

const PHOTOS_DIR = path.resolve(__dirname, '../../');

async function createBucketIfNotExists(bucketName) {
  const { data: buckets } = await supabase.storage.listBuckets();
  const exists = buckets?.find(b => b.name === bucketName);
  
  if (!exists) {
    const { data, error } = await supabase.storage.createBucket(bucketName, {
      public: true,
      allowedMimeTypes: bucketName === 'fotos' 
        ? ['image/jpeg', 'image/png', 'image/webp'] 
        : ['audio/mpeg', 'audio/mp3', 'audio/mp4', 'audio/ogg', 'video/mp4'],
      fileSizeLimit: 52428800, // 50MB
    });
    if (error) {
      console.error(`Error creating bucket ${bucketName}:`, error);
    } else {
      console.log(`✅ Bucket "${bucketName}" created successfully`);
    }
  } else {
    console.log(`ℹ️  Bucket "${bucketName}" already exists`);
  }
}

async function uploadFile(bucket, filePath, destName, contentType) {
  const fileBuffer = fs.readFileSync(filePath);
  
  // Try to remove existing file first (ignore errors)
  await supabase.storage.from(bucket).remove([destName]);
  
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(destName, fileBuffer, {
      contentType,
      upsert: true,
    });

  if (error) {
    console.error(`❌ Error uploading ${destName}:`, error.message);
    return false;
  }
  
  console.log(`✅ Uploaded: ${destName}`);
  return true;
}

async function main() {
  console.log('\n🎬 Netflix do Amor — Upload de Assets\n');
  console.log('📁 Pasta de fotos:', PHOTOS_DIR);
  
  // Create buckets
  console.log('\n📦 Criando buckets...\n');
  await createBucketIfNotExists('fotos');
  await createBucketIfNotExists('musica');

  // Find all image files
  const allFiles = fs.readdirSync(PHOTOS_DIR);
  const imageFiles = allFiles
    .filter(f => f.toLowerCase().endsWith('.jpeg') || f.toLowerCase().endsWith('.jpg') || f.toLowerCase().endsWith('.png'))
    .sort();
  
  const audioFiles = allFiles
    .filter(f => f.toLowerCase().endsWith('.mpeg') || f.toLowerCase().endsWith('.mp3') || f.toLowerCase().endsWith('.mp4'));

  console.log(`\n📸 Encontradas ${imageFiles.length} fotos`);
  console.log(`🎵 Encontrados ${audioFiles.length} arquivos de áudio\n`);

  // Upload photos
  console.log('--- Uploading Fotos ---\n');
  for (let i = 0; i < imageFiles.length; i++) {
    const num = String(i + 1).padStart(2, '0');
    const destName = `foto-${num}.jpeg`;
    const filePath = path.join(PHOTOS_DIR, imageFiles[i]);
    await uploadFile('fotos', filePath, destName, 'image/jpeg');
  }

  // Upload music
  console.log('\n--- Uploading Música ---\n');
  for (const audioFile of audioFiles) {
    const filePath = path.join(PHOTOS_DIR, audioFile);
    await uploadFile('musica', filePath, 'musica.mpeg', 'audio/mpeg');
  }

  console.log('\n🎉 Upload completo!\n');
  
  // Print public URLs
  console.log('📎 URLs públicas:');
  for (let i = 0; i < imageFiles.length; i++) {
    const num = String(i + 1).padStart(2, '0');
    const { data } = supabase.storage.from('fotos').getPublicUrl(`foto-${num}.jpeg`);
    console.log(`  Foto ${num}: ${data.publicUrl}`);
  }
  
  const { data: musicUrl } = supabase.storage.from('musica').getPublicUrl('musica.mpeg');
  console.log(`  Música: ${musicUrl.publicUrl}`);
}

main().catch(console.error);
