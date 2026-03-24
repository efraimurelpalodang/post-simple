import ViewUserButton from "./ViewUserButton";

const PostCard = ({post}: any) => {
  return (
    <div className="max-w-86 w-full p-6 bg-white border rounded-lg shadow-lg grid grid-cols-1 content-between">
      <h3 className="text-xl text-gray-400 font-semibold">{post.title}</h3>
      <p className="mt-4 text-gray-600">{post.body}</p>
      <div className="flex items-center mt-6">
        <span className="text-2xl font-bold">$9</span>
        <span className="ml-1 text-sm text-gray-600">/ month</span>
        <ViewUserButton userId={post.userId}/>
      </div>
    </div>
  );
}

export default PostCard