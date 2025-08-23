import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Edit3, Check, X, Mail, Phone, MapPin, Github, Linkedin, Twitter, Globe, ExternalLink } from 'lucide-react';

interface ContactData {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  twitter: string;
  website: string;
}

interface ContactSectionProps {
  data: ContactData;
  onChange: (data: ContactData) => void;
}

const contactFields = [
  { key: 'email' as keyof ContactData, label: 'Email Address', icon: Mail, placeholder: 'your.email@example.com', type: 'email' },
  { key: 'phone' as keyof ContactData, label: 'Phone Number', icon: Phone, placeholder: '+1 (555) 123-4567', type: 'tel' },
  { key: 'linkedin' as keyof ContactData, label: 'LinkedIn Profile', icon: Linkedin, placeholder: 'linkedin.com/in/yourprofile', type: 'url' },
  { key: 'github' as keyof ContactData, label: 'GitHub Profile', icon: Github, placeholder: 'github.com/yourusername', type: 'url' },
  { key: 'twitter' as keyof ContactData, label: 'Twitter Profile', icon: Twitter, placeholder: '@yourusername or twitter.com/yourusername', type: 'url' },
  { key: 'website' as keyof ContactData, label: 'Personal Website', icon: Globe, placeholder: 'https://yourwebsite.com', type: 'url' }
];

export function ContactSection({ data, onChange }: ContactSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<ContactData>(data);

  const handleSave = () => {
    onChange(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(data);
    setIsEditing(false);
  };

  const formatUrl = (url: string, type: string) => {
    if (!url) return '';
    
    // Handle special cases
    if (type === 'twitter' && url.startsWith('@')) {
      return `https://twitter.com/${url.slice(1)}`;
    }
    
    // Add https:// if no protocol is specified
    if (url && !url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('mailto:') && !url.startsWith('tel:')) {
      if (type === 'email') return `mailto:${url}`;
      if (type === 'phone') return `tel:${url}`;
      return `https://${url}`;
    }
    
    return url;
  };

  const getDisplayValue = (value: string, type: string) => {
    if (!value) return '';
    
    if (type === 'email' && value.startsWith('mailto:')) {
      return value.replace('mailto:', '');
    }
    if (type === 'phone' && value.startsWith('tel:')) {
      return value.replace('tel:', '');
    }
    if (value.startsWith('https://')) {
      return value.replace('https://', '');
    }
    if (value.startsWith('http://')) {
      return value.replace('http://', '');
    }
    
    return value;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold">Contact Information</h2>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {contactFields.map((field) => (
          <Card key={field.key}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <field.icon className="h-5 w-5" />
                {field.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {isEditing ? (
                  <Input
                    type={field.type}
                    value={editData[field.key]}
                    onChange={(e) => setEditData({ ...editData, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                  />
                ) : (
                  <div className="p-3 bg-muted rounded-md min-h-[44px] flex items-center">
                    {data[field.key] ? (
                      <div className="flex items-center justify-between w-full">
                        <span>{getDisplayValue(data[field.key], field.key)}</span>
                        {data[field.key] && (field.key === 'linkedin' || field.key === 'github' || field.key === 'twitter' || field.key === 'website') && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            asChild
                          >
                            <a 
                              href={formatUrl(data[field.key], field.key)} 
                              target="_blank" 
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                        {data[field.key] && field.key === 'email' && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            asChild
                          >
                            <a href={formatUrl(data[field.key], field.key)}>
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                        {data[field.key] && field.key === 'phone' && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            asChild
                          >
                            <a href={formatUrl(data[field.key], field.key)}>
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    ) : (
                      <span className="text-muted-foreground italic">Not provided</span>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contact Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {contactFields.map((field) => (
              <div key={field.key} className="text-center">
                <field.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="text-sm font-medium">{field.label}</div>
                <div className="text-xs text-muted-foreground">
                  {data[field.key] ? 'Provided' : 'Not set'}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  );
}