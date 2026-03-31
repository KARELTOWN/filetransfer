import {
  S3Client,
  GetObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
export default function fileService() {
  const client = new S3Client({
    region: process.env.R2_REGION ?? "auto",
    endpoint: process.env.R2_ENDPOINT,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
  });

  const uploadFile = async (file) => {
    try {
      await client.send(
        new PutObjectCommand({
          Bucket: process.env.R2_BUCKET,
          Key: file.filename,
          Body: file.buffer,
        }),
      );
      console.log("Fichier envoyé à la R2");
    } catch (error) {
      throw new error();
    }
  };

  const getFile = async (key) => {
    try {
      const response = await client.send(
        new GetObjectCommand({
          Bucket: process.env.R2_BUCKET,
          Key: key
        }),
      );
      const chunks =[]
      for await (const chunk of response.Body) {
        chunks.push(chunk)
      }
      return Buffer.concat(chunks);
    } catch (error) {
      throw new error();
    }
  };

  return {
    uploadFile,
    getFile
  };
}
