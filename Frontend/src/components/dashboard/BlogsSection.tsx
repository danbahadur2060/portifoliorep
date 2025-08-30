import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Plus, Edit3, Trash2, Calendar, Tag, X } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import axios from "axios";
import { Select } from "../ui/select";
import { Switch } from "../ui/switch";

export function BlogsSection() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [newBlog, setNewBlog] = useState<any | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTag, setNewTag] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [onCheckedChange, setOnCheckedChange] = useState(false);

  // ✅ Load all blogs on mount
  useEffect(() => {
    const fetchBlogs = async () => {
      const token = localStorage.getItem("token");
      try {
        await axios
          .get("http://localhost:3000/api/getallblogs", {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((res) => {
            setBlogs(res.data.blogs);
          })
          .catch((err) => {
            toast.error(err.response.data.message);
          });
      } catch (err: any) {
        console.error("Error fetching blogs", err);
      }
    };
    fetchBlogs();
  }, []);

  // ✅ Add Blog (open dialog)
  function handleAddBlog() {
    setNewBlog({
      title: "",
      Featured: Boolean(onCheckedChange).toString(),
      content: "",
      image: "",
      tags: [],
      publishDate: new Date().toISOString().split("T")[0],
    });
    setSelectedFile(null);
    setIsDialogOpen(true);
  }

  // ✅ Edit Blog
  function handleEditBlog(blog: any) {
    setNewBlog(blog);
    setIsDialogOpen(true);
  }

  // ✅ Delete Blog
  async function handleDeleteBlog(id: string) {
    const token = localStorage.getItem("token");
    try {
      await axios
        .delete(`http://localhost:3000/api/deleteblog/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          toast.success(res.data.message);
          setBlogs(blogs.filter((b) => b._id !== id));
        })
        .then(() => setIsDialogOpen(false))
        .catch((err) => {
          toast.error(err.response.data.message);
        });
    } catch (err: any) {
      toast.error(err.response.data.message);
    }
  }

  // ✅ Save Blog (Create or Update with File Upload)
  async function handleSaveBlog() {
    if (!newBlog) return;
    const token = localStorage.getItem("token");

    try {
      const formData = new FormData();
      formData.append("title", newBlog.title);
      formData.append("Featured", newBlog.Featured);
      formData.append("content", newBlog.content);
      formData.append("tags", JSON.stringify(newBlog.tags));
      formData.append("publishDate", newBlog.publishDate);

      if (selectedFile) {
        formData.append("image", selectedFile); // 👈 backend req.file("image")
      }

      let res;
      if (newBlog._id) {
        // update blog
        res = await axios
          .put(`http://localhost:3000/api/updateblog/${newBlog._id}`, formData, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          })
          .then((res) => {
            toast.success(res.data.message);
            return res;
          })
          .catch((err) => {
            toast.error(err.response.data.message);
          });

        if (res?.data?.blog) {
          setBlogs(
            blogs.map((b) => (b._id === newBlog._id ? res.data.blog : b))
          );
        }
      } else {
        // create blog
        res = await axios
          .post("http://localhost:3000/api/createblog", formData, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          })
          .then((res) => {
            toast.success(res.data.message);
            return res;
          })
          .catch((err) => {
            toast.error(err.response.data.message);
          });

        if (res?.data?.blog) {
          setBlogs([...blogs, res.data.blog]);
        }
      }

      setIsDialogOpen(false);
      setNewBlog(null);
      setSelectedFile(null);
    } catch (err: any) {
      toast.error(err.response.data.message);
    }
  }

  // ✅ File Upload Handler
  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      if (newBlog) {
        setNewBlog({ ...newBlog, image: e.target.files[0].name });
      }
    }
  }

  // ✅ Add Tag
  const addTag = () => {
    if (newTag && newBlog && !newBlog.tags.includes(newTag)) {
      setNewBlog({
        ...newBlog,
        tags: [...newBlog.tags, newTag],
      });
      setNewTag("");
    }
  };

  // ✅ Remove Tag
  const removeTag = (tag: string) => {
    if (newBlog) {
      setNewBlog({
        ...newBlog,
        tags: newBlog.tags.filter((t: string) => t !== tag),
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold">Blogs</h2>
        <Button onClick={handleAddBlog}>
          <Plus className="h-4 w-4 mr-2" />
          Add Blog
        </Button>
      </div>

      {/* ✅ Blogs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <Card key={blog._id} className="overflow-hidden">
            <div className="relative h-48 bg-muted">
              {blog.image ? (
                <ImageWithFallback
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  No Image
                </div>
              )}
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">{blog.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {blog.Featured}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {blog.tags.slice(0, 3).map((tag: string) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
                {blog.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{blog.tags.length - 3}
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {blog.publishDate}
                </span>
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
                    onClick={() => handleDeleteBlog(blog._id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {blogs.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No blogs added yet</p>
            <Button onClick={handleAddBlog}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Blog
            </Button>
          </CardContent>
        </Card>
      )}

      {/* ✅ Blog Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {newBlog?._id ? "Edit Blog" : "Add New Blog"}
            </DialogTitle>
          </DialogHeader>

          {newBlog && (
            <div className="space-y-4">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="blog-title">Title</Label>
                <Input
                  id="blog-title"
                  value={newBlog.title}
                  onChange={(e) =>
                    setNewBlog({ ...newBlog, title: e.target.value })
                  }
                  placeholder="My Blog Post"
                />
              </div>

              {/* Featured */}
              <div className="space-y-2">
                <Label htmlFor="Featured">Featured</Label>
                
                  <Switch checked={newBlog.Featured === "true"} onCheckedChange={(checked) => setNewBlog({ ...newBlog, Featured: checked ? "true" : "false" })} />

                  
               
               
              </div>

              {/* Content */}
              <div className="space-y-2">
                <Label htmlFor="blog-content">Content</Label>
                <Textarea
                  id="blog-content"
                  value={newBlog.content}
                  onChange={(e) =>
                    setNewBlog({ ...newBlog, content: e.target.value })
                  }
                  placeholder="Write your blog here..."
                  rows={6}
                />
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label htmlFor="blog-image">Blog Image</Label>
                <div className="space-y-2">
                  <Input
                    id="blog-image"
                    value={newBlog.image}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, image: e.target.value })
                    }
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
                      name="image"
                    />
                    {selectedFile && (
                      <span className="text-sm text-muted-foreground">
                        {selectedFile.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <Label>Tags</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add tag"
                    onKeyDown={(e) =>
                      e.key === "Enter" && (e.preventDefault(), addTag())
                    }
                  />
                  <Button onClick={addTag} size="sm">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {newBlog.tags.map((tag: string) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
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

              {/* Publish Date */}
              <div className="space-y-2">
                <Label htmlFor="publish-date">Publish Date</Label>
                <Input
                  type="date"
                  id="publish-date"
                  value={newBlog.publishDate}
                  onChange={(e) =>
                    setNewBlog({ ...newBlog, publishDate: e.target.value })
                  }
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handleSaveBlog}>
                  {newBlog._id ? "Update Blog" : "Add Blog"}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
