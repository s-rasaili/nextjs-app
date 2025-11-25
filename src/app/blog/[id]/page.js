export default async function BlogPost({ params }) {
  const resolvedParams = await params;

  return (
    <h1>Blog ID: {resolvedParams.id}</h1>
  );
}
