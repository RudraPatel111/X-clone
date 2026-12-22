import Post from './Post';

const mockPosts = [
  { id: 1, name: 'Campus News', handle: 'campusnews', text: 'Welcome to the campus feed! #hello' },
  { id: 2, name: 'Tech Club', handle: 'techclub', text: 'Hackathon registrations are open. #coding' },
  { id: 3, name: 'Tech Club', handle: 'techclub', text: 'Anyone learning React? @campusnews' },
];

function Feed() {
  return (
    <div>
      <h2 className="feed-title">Home</h2>
      {mockPosts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}

export default Feed;