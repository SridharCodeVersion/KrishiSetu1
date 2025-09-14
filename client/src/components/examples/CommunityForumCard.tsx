import CommunityForumCard from '../CommunityForumCard';

export default function CommunityForumCardExample() {
  const mockPosts = [
    {
      id: "1",
      author: "Raj Patel",
      title: "Best irrigation techniques for wheat in winter",
      content: "I've been experimenting with drip irrigation for my wheat crop and seeing great results. The water efficiency is much better than traditional methods. Anyone else tried this?",
      category: "crop-tips",
      likes: 12,
      replies: 8,
      timeAgo: "2 hours ago",
      trending: true
    },
    {
      id: "2",
      author: "Priya Singh",
      title: "Pest control for cotton without chemicals",
      content: "Looking for organic pest control methods for cotton. The weather this season seems to be attracting more pests than usual.",
      category: "pest-control",
      likes: 7,
      replies: 5,
      timeAgo: "5 hours ago"
    },
    {
      id: "3",
      author: "Kumar Das",
      title: "Market prices looking good for rice this season",
      content: "Rice prices have been trending upward in our local market. Good time to plan the harvest and storage strategy.",
      category: "market",
      likes: 15,
      replies: 12,
      timeAgo: "1 day ago"
    }
  ];

  return (
    <div className="p-4 max-w-md">
      <CommunityForumCard 
        posts={mockPosts}
        onCreatePost={() => console.log("Create new post")}
        onViewPost={(id) => console.log("View post:", id)}
      />
    </div>
  );
}