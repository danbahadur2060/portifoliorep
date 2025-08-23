import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Plus, Edit3, Trash2, X, Building, Calendar } from 'lucide-react';

interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
  achievements: string[];
}

interface ExperienceSectionProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

export function ExperienceSection({ data, onChange }: ExperienceSectionProps) {
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newAchievement, setNewAchievement] = useState('');

  const emptyExperience: Experience = {
    id: '',
    company: '',
    position: '',
    duration: '',
    description: '',
    achievements: []
  };

  const handleAddExperience = () => {
    setEditingExperience({ ...emptyExperience, id: Date.now().toString() });
    setIsDialogOpen(true);
  };

  const handleEditExperience = (experience: Experience) => {
    setEditingExperience(experience);
    setIsDialogOpen(true);
  };

  const handleSaveExperience = () => {
    if (!editingExperience) return;

    if (editingExperience.id && data.find(e => e.id === editingExperience.id)) {
      // Update existing experience
      const updatedExperiences = data.map(e => 
        e.id === editingExperience.id ? editingExperience : e
      );
      onChange(updatedExperiences);
    } else {
      // Add new experience
      const newExperience = { ...editingExperience, id: editingExperience.id || Date.now().toString() };
      onChange([newExperience, ...data]);
    }

    setIsDialogOpen(false);
    setEditingExperience(null);
  };

  const handleDeleteExperience = (id: string) => {
    const updatedExperiences = data.filter(e => e.id !== id);
    onChange(updatedExperiences);
  };

  const addAchievement = () => {
    if (newAchievement && editingExperience && !editingExperience.achievements.includes(newAchievement)) {
      setEditingExperience({
        ...editingExperience,
        achievements: [...editingExperience.achievements, newAchievement]
      });
      setNewAchievement('');
    }
  };

  const removeAchievement = (achievement: string) => {
    if (editingExperience) {
      setEditingExperience({
        ...editingExperience,
        achievements: editingExperience.achievements.filter(a => a !== achievement)
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold">Experience</h2>
        <Button onClick={handleAddExperience}>
          <Plus className="h-4 w-4 mr-2" />
          Add Experience
        </Button>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-6">
        {data.map((experience, index) => (
          <Card key={experience.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    {experience.company}
                  </CardTitle>
                  <div className="space-y-1">
                    <p className="font-medium text-primary">{experience.position}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {experience.duration}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => handleEditExperience(experience)}
                  >
                    <Edit3 className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => handleDeleteExperience(experience.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{experience.description}</p>
              
              {experience.achievements.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium">Key Achievements:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    {experience.achievements.map((achievement, i) => (
                      <li key={i} className="text-muted-foreground">{achievement}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {data.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No work experience added yet</p>
            <Button onClick={handleAddExperience}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Experience
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Edit Experience Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingExperience?.id && data.find(e => e.id === editingExperience.id) 
                ? 'Edit Experience' 
                : 'Add New Experience'
              }
            </DialogTitle>
          </DialogHeader>

          {editingExperience && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input
                    id="company"
                    value={editingExperience.company}
                    onChange={(e) => setEditingExperience({ ...editingExperience, company: e.target.value })}
                    placeholder="Acme Corp"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    value={editingExperience.position}
                    onChange={(e) => setEditingExperience({ ...editingExperience, position: e.target.value })}
                    placeholder="Senior Developer"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  value={editingExperience.duration}
                  onChange={(e) => setEditingExperience({ ...editingExperience, duration: e.target.value })}
                  placeholder="Jan 2020 - Present"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Job Description</Label>
                <Textarea
                  id="description"
                  value={editingExperience.description}
                  onChange={(e) => setEditingExperience({ ...editingExperience, description: e.target.value })}
                  placeholder="Describe your role, responsibilities, and key projects..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label>Key Achievements</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newAchievement}
                    onChange={(e) => setNewAchievement(e.target.value)}
                    placeholder="Add an achievement"
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addAchievement())}
                  />
                  <Button onClick={addAchievement} size="sm">
                    Add
                  </Button>
                </div>
                <div className="space-y-2">
                  {editingExperience.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center justify-between bg-muted p-2 rounded">
                      <span className="text-sm">{achievement}</span>
                      <button
                        onClick={() => removeAchievement(achievement)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveExperience}>
                  {editingExperience.id && data.find(e => e.id === editingExperience.id) 
                    ? 'Update Experience' 
                    : 'Add Experience'
                  }
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Preview */}
      {data.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-6">Work Experience</h3>
              <div className="space-y-6">
                {data.map((experience, index) => (
                  <div key={experience.id} className="relative">
                    {index < data.length - 1 && (
                      <div className="absolute left-4 top-8 w-0.5 h-full bg-border"></div>
                    )}
                    <div className="flex gap-4">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{experience.position}</h4>
                        <p className="text-primary">{experience.company}</p>
                        <p className="text-sm text-muted-foreground mb-2">{experience.duration}</p>
                        <p className="text-sm">{experience.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}