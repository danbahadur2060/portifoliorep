import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Plus, X, Edit3, Check } from "lucide-react";

interface Skills {
  technical: string[];
  languages: string[];
  frameworks: string[];
}

interface SkillsSectionProps {
  data: Skills;
  onChange: (data: Skills) => void;
}

const skillCategories = [
  { key: "technical" as keyof Skills, label: "Technical Skills", description: "Programming languages and technical concepts" },
  { key: "frameworks" as keyof Skills, label: "Frameworks & Libraries", description: "Development frameworks and libraries" },
  { key: "languages" as keyof Skills, label: "Languages", description: "Spoken languages" },
];

export function SkillsSection({ data, onChange }: SkillsSectionProps) {
  // Ensure fallback arrays in case parent passes undefined
  const safeData: Skills = {
    technical: data?.technical || [],
    languages: data?.languages || [],
    frameworks: data?.frameworks || [],
  };

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Skills>(safeData);
  const [newSkills, setNewSkills] = useState<Record<keyof Skills, string>>({
    technical: "",
    languages: "",
    frameworks: "",
  });

  // Keep editData in sync when parent updates
  useEffect(() => {
    setEditData({
      technical: data?.technical || [],
      languages: data?.languages || [],
      frameworks: data?.frameworks || [],
    });
  }, [data]);

  const handleSave = () => {
    onChange(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(safeData);
    setIsEditing(false);
  };

  const addSkill = (category: keyof Skills) => {
    const skill = newSkills[category].trim();
    if (skill && !editData[category].includes(skill)) {
      setEditData({
        ...editData,
        [category]: [...editData[category], skill],
      });
      setNewSkills({ ...newSkills, [category]: "" });
    }
  };

  const removeSkill = (category: keyof Skills, skill: string) => {
    setEditData({
      ...editData,
      [category]: editData[category].filter((s) => s !== skill),
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent, category: keyof Skills) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill(category);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Edit / Save / Cancel */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold">Skills</h2>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button onClick={handleSave} size="sm">
                <Check className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button onClick={handleCancel} variant="outline" size="sm">
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} size="sm">
              <Edit3 className="h-4 w-4 mr-2" />
              Edit
            </Button>
          )}
        </div>
      </div>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {skillCategories.map((category) => (
          <Card key={category.key}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {category.label}
                <Badge variant="outline">
                  {(isEditing ? editData : safeData)[category.key].length}
                </Badge>
              </CardTitle>
              <p className="text-sm text-muted-foreground">{category.description}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Add new skill input */}
              {isEditing && (
                <div className="flex gap-2">
                  <Input
                    value={newSkills[category.key]}
                    onChange={(e) => setNewSkills({ ...newSkills, [category.key]: e.target.value })}
                    placeholder={`Add ${category.label.toLowerCase()}`}
                    onKeyDown={(e) => handleKeyDown(e, category.key)}
                  />
                  <Button
                    onClick={() => addSkill(category.key)}
                    size="sm"
                    disabled={!newSkills[category.key].trim()}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              )}

              {/* Skills list */}
              <div className="flex flex-wrap gap-2">
                {(isEditing ? editData : safeData)[category.key].map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className={`flex items-center gap-1 ${isEditing ? "pr-1" : ""}`}
                  >
                    {skill}
                    {isEditing && (
                      <button
                        onClick={() => removeSkill(category.key, skill)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </Badge>
                ))}
              </div>

              {/* Empty state */}
              {(isEditing ? editData : safeData)[category.key].length === 0 && (
                <p className="text-sm text-muted-foreground italic">
                  No {category.label.toLowerCase()} added yet
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Skills Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Skills Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category) => (
              <div key={category.key} className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {safeData[category.key].length}
                </div>
                <div className="text-sm text-muted-foreground">{category.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-center">My Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillCategories.map((category) => (
                <div key={category.key}>
                  <h4 className="font-medium mb-3">{category.label}</h4>
                  <div className="flex flex-wrap gap-2">
                    {safeData[category.key].map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
