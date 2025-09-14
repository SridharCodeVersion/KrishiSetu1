
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, MessageCircle, Users, Plus, TrendingUp, Send, Clock, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { translate } from "../i18n";

interface ForumPost {
  id: string;
  author: string;
  title: string;
  content: string;
  category: string;
  likes: number;
  replies: number;
  timeAgo: string;
  trending?: boolean;
  location: string;
  chatMessages?: ChatMessage[];
}

interface ChatMessage {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  avatar?: string;
}

interface CommunityForumCardProps {
  posts: ForumPost[];
  onCreatePost?: (post: Omit<ForumPost, 'id' | 'likes' | 'replies' | 'timeAgo'>) => void;
  onViewPost?: (postId: string) => void;
  currentLanguage: string;
  currentLocation: { state: string; district: string; village: string };
}

export default function CommunityForumCard({ 
  posts, 
  onCreatePost, 
  onViewPost, 
  currentLanguage,
  currentLocation 
}: CommunityForumCardProps) {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showPostDetail, setShowPostDetail] = useState<string | null>(null);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: '',
    author: 'Current User'
  });
  const [chatMessage, setChatMessage] = useState('');
  const [localChatMessages, setLocalChatMessages] = useState<{ [postId: string]: ChatMessage[] }>({});

  const t = (key: string) => translate(key, currentLanguage);

  // Filter posts by location
  const filteredPosts = posts.filter(post => 
    post.location.includes(currentLocation.district) || 
    post.location.includes(currentLocation.state)
  );

  const handleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
    console.log(`Toggled like for post: ${postId}`);
  };

  const handleCreatePost = () => {
    setShowCreatePost(true);
  };

  const handleSubmitPost = () => {
    if (newPost.title && newPost.content && newPost.category) {
      const postToCreate = {
        ...newPost,
        location: `${currentLocation.village}, ${currentLocation.district}, ${currentLocation.state}`,
        trending: false,
        chatMessages: []
      };
      onCreatePost?.(postToCreate);
      setNewPost({ title: '', content: '', category: '', author: 'Current User' });
      setShowCreatePost(false);
    }
  };

  const handleViewPost = (postId: string) => {
    setShowPostDetail(postId);
    onViewPost?.(postId);
  };

  const handleSendMessage = (postId: string) => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        author: 'Current User',
        content: chatMessage,
        timestamp: 'Just now'
      };
      
      setLocalChatMessages(prev => ({
        ...prev,
        [postId]: [...(prev[postId] || []), newMessage]
      }));
      
      setChatMessage('');
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "crop-tips": "default",
      "weather": "secondary",
      "equipment": "outline",
      "market": "default",
      "pest-control": "destructive"
    };
    return colors[category] || "secondary";
  };

  const getAuthorInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const selectedPost = filteredPosts.find(post => post.id === showPostDetail);
  const postChatMessages = selectedPost ? [
    ...(selectedPost.chatMessages || []),
    ...(localChatMessages[selectedPost.id] || [])
  ] : [];

  return (
    <>
      <Card data-testid="card-community-forum">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Users className="w-5 h-5 text-primary" />
              {t("Community Forum")}
            </CardTitle>
            <Button 
              size="sm" 
              onClick={handleCreatePost}
              data-testid="button-create-post"
              className="flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              {t("New Post")}
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 inline mr-1" />
            {currentLocation.village}, {currentLocation.district}
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="p-4 rounded-lg border hover-elevate cursor-pointer transition-colors"
                onClick={() => handleViewPost(post.id)}
                data-testid={`post-${post.id}`}
              >
                <div className="flex items-start gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs">
                      {getAuthorInitials(post.author)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span 
                        className="font-medium text-sm truncate"
                        data-testid={`post-author-${post.id}`}
                      >
                        {post.author}
                      </span>
                      <Badge 
                        variant={getCategoryColor(post.category)} 
                        className="text-xs"
                        data-testid={`post-category-${post.id}`}
                      >
                        {t(post.category.replace('-', ' '))}
                      </Badge>
                      {post.trending && (
                        <Badge variant="default" className="text-xs">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground ml-auto">
                        {post.timeAgo}
                      </span>
                    </div>
                    
                    <h4 
                      className="font-semibold text-sm mb-2 line-clamp-1"
                      data-testid={`post-title-${post.id}`}
                    >
                      {post.title}
                    </h4>
                    
                    <p 
                      className="text-sm text-muted-foreground line-clamp-2 mb-3"
                      data-testid={`post-content-${post.id}`}
                    >
                      {post.content}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(post.id);
                        }}
                        data-testid={`button-like-${post.id}`}
                        className={`flex items-center gap-1 text-xs h-auto p-1 ${
                          likedPosts.has(post.id) ? 'text-red-600' : 'text-muted-foreground'
                        }`}
                      >
                        <Heart 
                          className={`w-4 h-4 ${
                            likedPosts.has(post.id) ? 'fill-current' : ''
                          }`} 
                        />
                        <span data-testid={`post-likes-${post.id}`}>
                          {post.likes + (likedPosts.has(post.id) ? 1 : 0)} {t("likes")}
                        </span>
                      </Button>
                      
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MessageCircle className="w-4 h-4" />
                        <span data-testid={`post-replies-${post.id}`}>
                          {post.replies + (localChatMessages[post.id]?.length || 0)} {t("replies")}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                      <MapPin className="w-3 h-3" />
                      {post.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredPosts.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>{t("No forum posts yet")}</p>
                <p className="text-xs">{t("Be the first to start a discussion!")}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Create Post Modal */}
      <Dialog open={showCreatePost} onOpenChange={setShowCreatePost}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{t("Create New Post")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">{t("Post Title")}</label>
              <Input
                value={newPost.title}
                onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                placeholder={t("Post Title")}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium">{t("Category")}</label>
              <Select 
                value={newPost.category} 
                onValueChange={(value) => setNewPost(prev => ({ ...prev, category: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("Category")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="crop-tips">{t("crop-tips")}</SelectItem>
                  <SelectItem value="weather">{t("weather")}</SelectItem>
                  <SelectItem value="equipment">{t("equipment")}</SelectItem>
                  <SelectItem value="market">{t("market")}</SelectItem>
                  <SelectItem value="pest-control">{t("pest-control")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium">{t("Post Content")}</label>
              <Textarea
                value={newPost.content}
                onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                placeholder={t("Post Content")}
                rows={4}
              />
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowCreatePost(false)}>
                {t("Cancel")}
              </Button>
              <Button onClick={handleSubmitPost}>
                {t("Publish Post")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Post Detail with Chat Modal */}
      <Dialog open={!!showPostDetail} onOpenChange={() => setShowPostDetail(null)}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh]">
          {selectedPost && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs">
                      {getAuthorInitials(selectedPost.author)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{selectedPost.title}</div>
                    <div className="text-sm text-muted-foreground font-normal">
                      by {selectedPost.author} • {selectedPost.timeAgo}
                    </div>
                  </div>
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant={getCategoryColor(selectedPost.category)}>
                    {t(selectedPost.category.replace('-', ' '))}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    {selectedPost.location}
                  </div>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <p>{selectedPost.content}</p>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Discussion ({postChatMessages.length})
                  </h4>
                  
                  <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
                    {postChatMessages.map((message) => (
                      <div key={message.id} className="flex items-start gap-3">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs">
                            {getAuthorInitials(message.author)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm">{message.author}</span>
                            <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                          </div>
                          <p className="text-sm">{message.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Input
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder={t("Type your message...")}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleSendMessage(selectedPost.id);
                        }
                      }}
                    />
                    <Button 
                      size="sm" 
                      onClick={() => handleSendMessage(selectedPost.id)}
                      disabled={!chatMessage.trim()}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
