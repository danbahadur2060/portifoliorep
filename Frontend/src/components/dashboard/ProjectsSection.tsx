import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Plus, Edit3, Trash2, ExternalLink, Github, X } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import axios from "axios";

export function ProjectsSection() {
  const [projects, setProjects] = useState<any[]>([]);
  const [newProject, setNewProject] = useState<any | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTech, setNewTech] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  // ✅ Load all projects on mount
  useEffect(() => {
    const fetchProjects = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get("http://localhost:3000/api/getallproject", {
          headers: { Authorization: `Bearer ${token}` },
        }).then((res)=>{
          setProjects(res.data.projects);
        }).catch((err)=>{
          toast.error(err.response.data.message);
        })
      } catch (err) {
        console.error("Error fetching projects", err);
      }
    };
    fetchProjects();
  }, []);

  // ✅ Add Technology
  const addTechnology = () => {
    if (newTech && newProject && !newProject.technologies.includes(newTech)) {
      setNewProject({
        ...newProject,
        technologies: [...newProject.technologies, newTech],
      });
      setNewTech("");
    }
  };

  // ✅ Remove Technology
  const removeTechnology = (tech: string) => {
    if (newProject) {
      setNewProject({
        ...newProject,
        technologies: newProject.technologies.filter((t: string) => t !== tech),
      });
    }
  };

  // ✅ Add Project (open dialog)
  function handleAddProject() {
    setNewProject({
      title: "",
      description: "",
      image: "",
      technologies: [],
      liveUrl: "",
      sourceUrl: "",
    });
    setSelectedFile(null);
    setIsDialogOpen(true);
  }

  // ✅ Edit Project
  function handleEditProject(project: any) {
    setNewProject(project);
    setIsDialogOpen(true);
  }

  // ✅ Delete Project
  async function handleDeleteProject(id: string) {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:3000/api/deleteproject/${id}`, {
        headers: { "Authorization": `Bearer ${token}` },
      }).then((res) => {
        toast.success(res.data.message);
        setProjects(projects.filter((p) => p._id !== id));
      }).then(() => {
        setIsDialogOpen(false);
      }).catch((err) => {
        toast.error(err.response.data.message);
      });
    } catch (err) {
      toast.error(err.response.data.message);
    }
  }

  // ✅ Save Project (Create or Update with File Upload)
  async function handleSaveProject() {
    if (!newProject) return;
    const token = localStorage.getItem("token");

    try {
      const formData = new FormData();
      formData.append("title", newProject.title);
      formData.append("description", newProject.description);
      formData.append("liveUrl", newProject.liveUrl);
      formData.append("sourceUrl", newProject.sourceUrl);
      formData.append("technologies", newProject.technologies);
      if (selectedFile) {
        formData.append("image", selectedFile); // 👈 backend req.file("image")
      }

      let res;
      if (newProject._id) {
        // update project
        res = await axios.put(
          `http://localhost:3000/api/updateproject/${newProject._id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        ).then((res) => {
          toast.success(res.data.message);
        }).catch((err) => {
          toast.error(err.response.data.message);
        });
        setProjects(
          projects.map((p) =>
            p._id === newProject._id ? res.data.project : p
          )
        );
      } else {
        // create project
        res = await axios.post(
          "http://localhost:3000/api/createproject",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        ).then((res) => {
          toast.success(res.data.message);
        }).catch((err) => {
          toast.error(err.response.data.message);
        });
        setProjects([...projects, res.data.project]);
      }
      setIsDialogOpen(false);
      setNewProject(null);
      setSelectedFile(null);
    } catch (err) {
      toast.error(err.response.data.message);
    }
  }

  // ✅ File Upload Handler
  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      if (newProject) {
        setNewProject({ ...newProject, image: e.target.files[0].name });
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold">Projects</h2>
        <Button onClick={handleAddProject}>
          <Plus className="h-4 w-4 mr-2" />
          Add Project
        </Button>
      </div>

      {/* ✅ Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project._id} className="overflow-hidden">
            <div className="relative h-48 bg-muted">
              {project.image ? (
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  No Image
                </div>
              )}
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {project.technologies.slice(0, 3).map((tech: string) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
                {project.technologies.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{project.technologies.length - 3}
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {project.liveUrl && (
                    <Button size="sm" variant="outline" asChild>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  )}
                  {project.sourceUrl && (
                    <Button size="sm" variant="outline" asChild>
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-3 w-3" />
                      </a>
                    </Button>
                  )}
                </div>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleEditProject(project)}
                  >
                    <Edit3 className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteProject(project._id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No projects added yet</p>
            <Button onClick={handleAddProject}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Project
            </Button>
          </CardContent>
        </Card>
      )}

      {/* ✅ Project Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {newProject?._id ? "Edit Project" : "Add New Project"}
            </DialogTitle>
          </DialogHeader>

          {newProject && (
            <div className="space-y-4">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="project-title">Project Title</Label>
                <Input
                  id="project-title"
                  value={newProject.title}
                  onChange={(e) =>
                    setNewProject({ ...newProject, title: e.target.value })
                  }
                  placeholder="My Awesome Project"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="project-description">Description</Label>
                <Textarea
                  id="project-description"
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject({ ...newProject, description: e.target.value })
                  }
                  placeholder="Describe your project..."
                  rows={4}
                />
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label htmlFor="project-image">Project Image</Label>
                <div className="space-y-2">
                  <Input
                    id="project-image"
                    value={newProject.image}
                    onChange={(e) =>
                      setNewProject({ ...newProject, image: e.target.value })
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

              {/* Technologies */}
              <div className="space-y-2">
                <Label>Technologies Used</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newTech}
                    onChange={(e) => setNewTech(e.target.value)}
                    placeholder="Add technology"
                    onKeyDown={(e) =>
                      e.key === "Enter" && (e.preventDefault(), addTechnology())
                    }
                  />
                  <Button onClick={addTechnology} size="sm">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {newProject.technologies.map((tech: string) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      {tech}
                      <button
                        onClick={() => removeTechnology(tech)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Live & Source URLs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="live-url">Live URL</Label>
                  <Input
                    id="live-url"
                    value={newProject.liveUrl}
                    onChange={(e) =>
                      setNewProject({ ...newProject, liveUrl: e.target.value })
                    }
                    placeholder="https://myproject.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="source-url">Source URL</Label>
                  <Input
                    id="source-url"
                    value={newProject.sourceUrl}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        sourceUrl: e.target.value,
                      })
                    }
                    placeholder="https://github.com/user/repo"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handleSaveProject}>
                  {newProject._id ? "Update Project" : "Add Project"}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
              <ToastContainer />

    </div>
  );
}
