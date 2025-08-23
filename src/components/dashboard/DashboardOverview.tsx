import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import { BarChart3, TrendingUp, User, Briefcase, GraduationCap, FileText, Mail, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { PortfolioData } from '../PortfolioDashboard';

interface DashboardOverviewProps {
  data: PortfolioData;
}

export function DashboardOverview({ data }: DashboardOverviewProps) {
  const totalProjects = data.projects.length;
  const publishedBlogs = data.blogs.filter(blog => blog.published).length;
  const totalBlogs = data.blogs.length;
  const totalSkills = Object.values(data.skills).flat().length;
  const totalExperience = data.experience.length;

  const completionPercentage = () => {
    let completed = 0;
    let total = 8;

    if (data.about.name) completed++;
    if (data.about.bio) completed++;
    if (data.about.profileImage) completed++;
    if (data.projects.length > 0) completed++;
    if (totalSkills > 0) completed++;
    if (data.experience.length > 0) completed++;
    if (data.contact.email) completed++;
    if (data.blogs.length > 0) completed++;

    return Math.round((completed / total) * 100);
  };

  const recentActivity = [
    { action: 'Updated profile information', time: '2 hours ago', type: 'about' },
    { action: 'Added new project', time: '1 day ago', type: 'project' },
    { action: 'Published blog post', time: '3 days ago', type: 'blog' },
    { action: 'Updated skills section', time: '1 week ago', type: 'skills' }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProjects}</div>
            <p className="text-xs text-muted-foreground">
              Active portfolio projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Published Blogs</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{publishedBlogs}</div>
            <p className="text-xs text-muted-foreground">
              {totalBlogs - publishedBlogs} drafts remaining
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Skills</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSkills}</div>
            <p className="text-xs text-muted-foreground">
              Across all categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Work Experience</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalExperience}</div>
            <p className="text-xs text-muted-foreground">
              Professional positions
            </p>
          </CardContent>
        </Card>
      </div>


  

      {/* Recent Projects */}
      {data.projects.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.projects.slice(0, 2).map((project) => (
                <div key={project.id} className="border rounded-lg p-4 space-y-3">
                  <h4 className="font-medium">{project.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Blog Posts */}
      {data.blogs.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Blog Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.blogs.slice(0, 3).map((blog) => (
                <div key={blog.id} className="flex items-start gap-3 pb-3 border-b last:border-b-0">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{blog.title}</h4>
                      <Badge variant={blog.published ? "default" : "secondary"}>
                        {blog.published ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {blog.excerpt}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-muted-foreground">{blog.publishDate}</span>
                      <div className="flex gap-1">
                        {blog.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}