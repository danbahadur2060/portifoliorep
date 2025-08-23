import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Plus, Edit3, Trash2, Eye, Calendar, Tag, X, FileText, Clock } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  tags: string[];
  publishDate: string;
  published: boolean;
}

interface BlogsSectionProps {
  data: Blog[];
  onChange: (data: Blog[]) => void;
}

export function BlogsSection({ data, onChange }: BlogsSectionProps) {
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const emptyBlog: Blog = {
    id: '',
    title: '',
    excerpt: '',
    content: '',
    image: '',
    tags: [],
    publishDate: new Date().toISOString().split('T')[0],
    published: false
  };

  const handleAddBlog = () => {
    setEditingBlog({ ...emptyBlog, id: Date.now().toString() });
    setIsDialogOpen(true);
  };

  const handleEditBlog = (blog: Blog) => {
    setEditingBlog(blog);
    setIsDialogOpen(true);
  };

  const handleSaveBlog = () => {
    if (!editingBlog) return;

    if (editingBlog.id && data.find(b => b.id === editingBlog.id)) {
      // Update existing blog
      const updatedBlogs = data.map(b => 
        b.id === editingBlog.id ? editingBlog : b
      );
      onChange(updatedBlogs);
    } else {
      // Add new blog
      const newBlog = { ...editingBlog, id: editingBlog.id || Date.now().toString() };
      onChange([newBlog, ...data]);
    }

    setIsDialogOpen(false);
    setEditingBlog(null);
  };

  const handleDeleteBlog = (id: string) => {
    const updatedBlogs = data.filter(b => b.id !== id);
    onChange(updatedBlogs);
  };

  const handleTogglePublished = (id: string) => {
    const updatedBlogs = data.map(blog =>
      blog.id === id ? { ...blog, published: !blog.published } : blog
    );
    onChange(updatedBlogs);
  };

  const addTag = () => {
    if (newTag && editingBlog && !editingBlog.tags.includes(newTag)) {
      setEditingBlog({
        ...editingBlog,
        tags: [...editingBlog.tags, newTag]
      });
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    if (editingBlog) {
      setEditingBlog({
        ...editingBlog,
        tags: editingBlog.tags.filter(t => t !== tag)
      });
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && editingBlog) {
      // In a real app, you would upload to a file service
      const imageUrl = URL.createObjectURL(file);
      setEditingBlog({ ...editingBlog, image: imageUrl });
    }
  };

  const filteredBlogs = data.filter(blog => {
    if (activeTab === 'published') return blog.published;
    if (activeTab === 'drafts') return !blog.published;
    return true;
  });

  const publishedCount = data.filter(b => b.published).length;
  const draftCount = data.filter(b => !b.published).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold">Blog Posts</h2>
        <Button onClick={handleAddBlog}>
          <Plus className="h-4 w-4 mr-2" />
          New Post
        </Button>
      </div>

      {/* Blog Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{data.length}</p>
                <p className="text-sm text-muted-foreground">Total Posts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Eye className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{publishedCount}</p>
                <p className="text-sm text-muted-foreground">Published</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{draftCount}</p>
                <p className="text-sm text-muted-foreground">Drafts</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Blog Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Posts ({data.length})</TabsTrigger>
          <TabsTrigger value="published">Published ({publishedCount})</TabsTrigger>
          <TabsTrigger value="drafts">Drafts ({draftCount})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((blog) => (
              <Card key={blog.id} className="overflow-hidden">
                <div className="relative h-48 bg-muted">
                  {blog.image ? (
                    <ImageWithFallback
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <FileText className="h-12 w-12" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2">
                    <Badge variant={blog.published ? "default" : "secondary"}>
                      {blog.published ? "Published" : "Draft"}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-2">{blog.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {blog.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {blog.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{blog.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {blog.publishDate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Switch
                        checked={blog.published}
                        onCheckedChange={() => handleTogglePublished(blog.id)}
                        size="sm"
                      />
                      <span className="text-xs">Publish</span>
                    </div>
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleEditBlog(blog)}
                      >
                        <Edit3 className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDeleteBlog(blog.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">
                  {activeTab === 'published' ? 'No published posts yet' :
                   activeTab === 'drafts' ? 'No draft posts yet' :
                   'No blog posts created yet'}
                </p>
                <Button onClick={handleAddBlog}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Post
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Edit Blog Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingBlog?.id && data.find(b => b.id === editingBlog.id) 
                ? 'Edit Blog Post' 
                : 'Create New Blog Post'
              }
            </DialogTitle>
            <DialogDescription>
              {editingBlog?.id && data.find(b => b.id === editingBlog.id) 
                ? 'Make changes to your blog post content, metadata, and publishing settings.' 
                : 'Create a new blog post with content, images, tags, and publishing options.'
              }
            </DialogDescription>
          </DialogHeader>

          {editingBlog && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="blog-title">Title</Label>
                  <Input
                    id="blog-title"
                    value={editingBlog.title}
                    onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                    placeholder="Enter blog post title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="publish-date">Publish Date</Label>
                  <Input
                    id="publish-date"
                    type="date"
                    value={editingBlog.publishDate}
                    onChange={(e) => setEditingBlog({ ...editingBlog, publishDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="blog-excerpt">Excerpt</Label>
                <Textarea
                  id="blog-excerpt"
                  value={editingBlog.excerpt}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  placeholder="Brief description of your blog post..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="blog-content">Content</Label>
                <Textarea
                  id="blog-content"
                  value={editingBlog.content}
                  onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                  placeholder="Write your blog post content here..."
                  rows={12}
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="blog-image">Featured Image</Label>
                <div className="space-y-2">
                  <Input
                    id="blog-image"
                    value={editingBlog.image}
                    onChange={(e) => setEditingBlog({ ...editingBlog, image: e.target.value })}
                    placeholder="Image URL or upload below"
                  />
                  <div className="flex items-center gap-2">
                    <Label htmlFor="image-upload" className="cursor-pointer">
                      <Button variant="outline" size="sm" asChild>
                        <span>Upload Image</span>
                      </Button>
                    </Label>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tags</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add tag"
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  />
                  <Button onClick={addTag} size="sm">
                    <Tag className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {editingBlog.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  checked={editingBlog.published}
                  onCheckedChange={(checked) => setEditingBlog({ ...editingBlog, published: checked })}
                />
                <Label>Publish immediately</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveBlog}>
                  {editingBlog.id && data.find(b => b.id === editingBlog.id) 
                    ? 'Update Post' 
                    : 'Create Post'
                  }
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}