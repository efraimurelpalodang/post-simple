import PostCard from "../components/card/card/PostCard"; 

const page = async () => {
  const respons = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: 'no-store', // agar saat production tetap realtime datanya
    // next: 
  });
  const posts: PostProps[] = await respons.json()

  return (
    <>
      <p>{new Date().toLocaleTimeString()}</p>
      <h1 className="bg-fuchsia-400">Hallo World!</h1>
      <div className="flex flex-wrap gap-y-8 justify-between mt-10">
        {posts.map(
          (post: PostProps) => (
          <PostCard key={post.id} post={post}/>
        ))}
      </div>
    </>
  );
}

export default page