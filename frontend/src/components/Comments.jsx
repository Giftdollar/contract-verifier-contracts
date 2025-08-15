import React, { useState } from "react";
import { ThumbsUp, ThumbsDown, MoreVertical, Reply } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { mockComments } from "../data/mockData";

const Comments = () => {
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState("");
  const [showReplies, setShowReplies] = useState({});

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        author: "You",
        avatar: "https://picsum.photos/40/40?random=999",
        content: newComment,
        likes: 0,
        timestamp: "now",
        replies: []
      };
      setComments([comment, ...comments]);
      setNewComment("");
    }
  };

  const toggleReplies = (commentId) => {
    setShowReplies(prev => ({
      ...prev,
      [commentId]: !prev[commentId]
    }));
  };

  const CommentItem = ({ comment, isReply = false }) => (
    <div className={`flex space-x-3 ${isReply ? 'ml-12 mt-3' : 'mb-6'}`}>
      <Avatar className="h-8 w-8">
        <AvatarImage src={comment.avatar} />
        <AvatarFallback className="bg-gray-700 text-white text-xs">
          {comment.author[0]}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-1">
          <span className="text-white font-medium text-sm">{comment.author}</span>
          <span className="text-gray-400 text-xs">{comment.timestamp}</span>
        </div>
        
        <p className="text-gray-300 text-sm mb-2 leading-5">{comment.content}</p>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-1 h-auto">
              <ThumbsUp className="h-4 w-4" />
            </Button>
            <span className="text-gray-400 text-xs">{comment.likes}</span>
          </div>
          
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-1 h-auto">
            <ThumbsDown className="h-4 w-4" />
          </Button>
          
          {!isReply && (
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white text-xs">
              <Reply className="h-3 w-3 mr-1" />
              Reply
            </Button>
          )}
          
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-1 h-auto">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
        
        {!isReply && comment.replies && comment.replies.length > 0 && (
          <div className="mt-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-400 hover:text-blue-300 text-xs p-0 h-auto"
              onClick={() => toggleReplies(comment.id)}
            >
              {showReplies[comment.id] ? 'Hide' : 'Show'} {comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}
            </Button>
            
            {showReplies[comment.id] && (
              <div className="mt-3 space-y-3">
                {comment.replies.map((reply) => (
                  <CommentItem key={reply.id} comment={reply} isReply={true} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="mt-8">
      <div className="flex items-center space-x-4 mb-6">
        <h2 className="text-white text-lg font-medium">
          {comments.length} Comments
        </h2>
        <Button variant="ghost" className="text-gray-400 hover:text-white text-sm">
          Sort by
        </Button>
      </div>
      
      {/* Add Comment */}
      <div className="flex space-x-3 mb-8">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-gray-700 text-white text-xs">
            Y
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Textarea
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="bg-transparent border-0 border-b border-gray-700 focus:border-blue-500 resize-none text-white placeholder-gray-400 rounded-none px-0"
            rows={1}
          />
          <div className="flex items-center justify-end space-x-2 mt-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-400 hover:text-white"
              onClick={() => setNewComment("")}
            >
              Cancel
            </Button>
            <Button 
              size="sm" 
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleAddComment}
              disabled={!newComment.trim()}
            >
              Comment
            </Button>
          </div>
        </div>
      </div>
      
      {/* Comments List */}
      <div className="space-y-1">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

export default Comments;