import React, { useState,useEffect} from 'react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from './ui/sidebar';
import { Settings, Eye, Edit3, Save, Plus, Trash2, Moon, Sun, LayoutDashboard, User, Briefcase, GraduationCap, Mail, FileText, Palette, LogOut } from 'lucide-react';
import { AboutSection } from './dashboard/AboutSection';
import { ProjectsSection } from './dashboard/ProjectsSection';
import { SkillsSection } from './dashboard/SkillsSection';
import { ExperienceSection } from './dashboard/ExperienceSection';
import { ContactSection } from './dashboard/ContactSection';
import { BlogsSection } from './dashboard/BlogsSection';
import { DashboardOverview } from './dashboard/DashboardOverview';
import axios from 'axios';

export interface PortfolioData {
  about: {
    _id: string;
    name: string;
    email: string;
    title: string;
    bio: string;
    profileImage: string;
    location: string;
  };
  projects: Array<{
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    liveUrl: string;
    githubUrl: string;
  }>;
  skills: {
    technical: string[];
    languages: string[];
    frameworks: string[];
  };
  experience: Array<{
    _id: string;
    title: string;
    company: string;
    location: string;
    description: string;
    achievements: string[];
  }>;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    twitter: string;
    website: string;
  };
  blogs: Array<{
    id: string;
    title: string;
    excerpt: string;
    content: string;
    image: string;
    tags: string[];
    publishDate: string;
    published: boolean;
  }>;
}



const initialData: PortfolioData = {
  about: {
    _id: "1",
    name: "John Doe",
    title: "Full Stack Developer",
    bio: "Passionate developer with 5+ years of experience building modern web applications. I love creating user-friendly interfaces and scalable backend systems.",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    location: "San Francisco, CA",
    email: "john.doe@example.com"
  },
  projects: [
    {
      id: "1",
      title: "E-commerce Platform",
      description: "A full-stack e-commerce solution with React, Node.js, and PostgreSQL",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/johndoe/ecommerce"
    },
    {
      id: "2",
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=400&fit=crop",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS"],
      liveUrl: "https://taskapp.example.com",
      githubUrl: "https://github.com/johndoe/taskapp"
    }
  ],
  skills: {
    technical: ["JavaScript", "TypeScript", "Python", "Java"],
    languages: ["English", "Spanish"],
    frameworks: ["React", "Vue.js", "Node.js", "Django", "Spring Boot"],
        },
  experience: [
    {
      id: "1",
      company: "Tech Corp",
      position: "Senior Full Stack Developer",
      duration: "2021 - Present",
      description: "Leading development of client-facing applications and APIs",
      achievements: [
        "Increased application performance by 40%",
        "Led team of 5 developers",
        "Implemented CI/CD pipeline"
      ]
    },
    {
      id: "2",
      company: "StartupXYZ",
      position: "Frontend Developer",
      duration: "2019 - 2021",
      description: "Built responsive web applications using modern frameworks",
      achievements: [
        "Developed 10+ React applications",
        "Improved user engagement by 25%",
        "Mentored junior developers"
      ]
    }
  ],
  contact: {
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    linkedin: "linkedin.com/in/johndoe",
    github: "github.com/johndoe",
    twitter: "@johndoe",
    website: "johndoe.dev"
  },
  blogs: [
    {
      id: "1",
      title: "Getting Started with React Hooks",
      excerpt: "Learn how to use React Hooks to manage state and side effects in your applications.",
      content: "React Hooks have revolutionized how we write React components...",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
      tags: ["React", "JavaScript", "Hooks"],
      publishDate: "2024-01-15",
      published: true
    },
    {
      id: "2",
      title: "Building Scalable APIs with Node.js",
      excerpt: "Best practices for creating robust and scalable backend APIs.",
      content: "When building APIs that need to scale...",
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop",
      tags: ["Node.js", "API", "Backend"],
      publishDate: "2024-01-20",
      published: false
    }
  ]
};

const menuItems = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: LayoutDashboard,
    description: 'Overview and analytics'
  },
  {
    id: 'about',
    title: 'About',
    icon: User,
    description: 'Personal information'
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: Briefcase,
    description: 'Portfolio projects'
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: GraduationCap,
    description: 'Technical skills'
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: Briefcase,
    description: 'Work history'
  },
  {
    id: 'blogs',
    title: 'Blogs',
    icon: FileText,
    description: 'Articles and posts'
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: Mail,
    description: 'Contact information'
  }
];

export function PortfolioDashboard() {
  const [data, setData] = useState<PortfolioData>(initialData);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const navigate = useNavigate();

const fetchAbout = async()=>{
  const backend = import.meta.env.VITE_BACKEND_URL
 return  await axios.get(`${backend}/api/getabout`)
}

fetchAbout().then((res)=>{
  data.about=res.data.about[0];
})

const fetchSkills = async()=>{
  const backend = import.meta.env.VITE_BACKEND_URL
 return  await axios.get(`${backend}/api/getskill`)
}

fetchSkills().then((res)=>{
  data.skills=res.data.skill[0];
  
})
const fetchExperience = async()=>{
  const backend = import.meta.env.VITE_BACKEND_URL
 return  await axios.get(`${backend}/api/getexperience`)
}

fetchExperience().then((res)=>{
  data.experience = res.data.experience[0];
})



  const updateData = (section: keyof PortfolioData, newData: any) => {
    setData(prev => ({
      ...prev,
      [section]: newData
    }));
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    // In a real app, this would save to a backend
    console.log('Saving data:', data);
    setHasUnsavedChanges(false);
    // Show success message
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };




  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardOverview data={data} />;
      case 'about':
        return <AboutSection data={data.about} onChange={(newData) => updateData('about', newData)} />;
      case 'projects':
        return <ProjectsSection/>;
      case 'skills':
        return <SkillsSection data={data.skills} onChange={(newData) => updateData('skills', newData)} />;
      case 'experience':
        return <ExperienceSection data={data.experience} onChange={(newData) => updateData('experience', newData)} />;
      case 'blogs':
        return <BlogsSection data={data.blogs} onChange={(newData) => updateData('blogs', newData)} />;
      case 'contact':
        return <ContactSection />;
      default:
        return <DashboardOverview data={data} />;
    }
  };

  const activeMenuItem = menuItems.find(item => item.id === activeSection);

  return (
    <SidebarProvider>
      <div className={`flex min-h-screen w-full bg-background ${isDarkMode ? 'dark' : ''}`}>
        {/* Sidebar */}
        <Sidebar className="border-r fixed top-0 left-0 h-full  overflow-y-auto"> 
          <SidebarHeader className="border-b px-7 py-4 w-full">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Palette className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Portfolio</h2>
                <p className="text-xs text-muted-foreground">Dashboard</p>
              </div>
            </div>
          </SidebarHeader>
          <div>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Portfolio Sections</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => setActiveSection(item.id)}
                        isActive={activeSection === item.id}
                        className="w-full"
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Actions</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => navigate("/")}>
                      <Eye className="h-4 w-4" />
                      <span>Preview</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={toggleTheme}>
                      {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                      <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={handleSave} disabled={!hasUnsavedChanges}>
                      <Save className="h-4 w-4" />
                      <span>Save Changes</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
              
              <div style={{position:"absolute",bottom:"20px",left:"10px",cursor:"pointer"}}>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">Dan Bahadur</h2>
                    <p className="text-xs text-muted-foreground">Full Stack Developer </p>
                  </div>
                  <div style={{color:'gray'}} onClick={()=>{
                    localStorage.setItem("isLoggedIn", "false");
                    navigate("/");
                  }}>
                    <LogOut />
                  </div>
                </div>
              </div>
          </div>
        </Sidebar>

        {/* Main Content */}
        <div className="flex flex-1 flex-col ml-[280px]">
          {/* Header */}
          <header className="border-b bg-card  sticky top-0 z-10 shrink-0">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <div>
                  <h1 className="text-2xl font-semibold">{activeMenuItem?.title}</h1>
                  <p className="text-sm text-muted-foreground">{activeMenuItem?.description}</p>
                </div>
                {hasUnsavedChanges && (
                  <span className="text-sm text-orange-600 bg-orange-100 dark:bg-orange-900/20 px-2 py-1 rounded">
                    Unsaved changes
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => navigate("/")}>
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  onClick={handleSave}
                  disabled={!hasUnsavedChanges}
                  className="bg-primary text-primary-foreground"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </header>

          {/* Content Area */}
          <main className="flex-1">
            <div className="p-6">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}