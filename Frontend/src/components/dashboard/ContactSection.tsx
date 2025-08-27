import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Edit3, Check, X, Mail, Phone, Github, Linkedin, Twitter, Globe, ExternalLink } from 'lucide-react';
import axios from 'axios';

interface ContactData {
  email: string;
  phone: string;
  linkedin_profile: string;
  github_profile: string;
  twitter_profile: string;
  personal_website: string;
  _id: string;
}

const contactFields = [
  { key: 'email' as keyof ContactData, label: 'Email Address', icon: Mail, placeholder: 'your.email@example.com', type: 'email' },
  { key: 'phone' as keyof ContactData, label: 'Phone Number', icon: Phone, placeholder: '+1 (555) 123-4567', type: 'tel' },
  { key: 'linkedin_profile' as keyof ContactData, label: 'LinkedIn Profile', icon: Linkedin, placeholder: 'linkedin.com/in/yourprofile', type: 'url' },
  { key: 'github_profile' as keyof ContactData, label: 'GitHub Profile', icon: Github, placeholder: 'github.com/yourusername', type: 'url' },
  { key: 'twitter_profile' as keyof ContactData, label: 'Twitter Profile', icon: Twitter, placeholder: '@yourusername or twitter.com/yourusername', type: 'text' },
  { key: 'personal_website' as keyof ContactData, label: 'Personal Website', icon: Globe, placeholder: 'https://yourwebsite.com', type: 'url' }
];

export function ContactSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    email: '',
    phone: '',
    linkedin_profile: '',
    github_profile: '',
    twitter_profile: '',
    personal_website: '',
    _id: ''
  });

  const fetchContact = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/getcontact");
      console.log(response.data.contacts[0]);
        setEditData(response.data.contacts[0]);
    } catch (error) {
      console.error("Error fetching contact data:", error);
    }
  };

  async function handleSave() {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:3000/api/updatecontact/${editData._id}`, editData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      await fetchContact();
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving contact data:", error);
    }
  }

  function handleCancel() {
    fetchContact();
    setIsEditing(false);
  }

  useEffect(() => {
    fetchContact();
  }, []);

  const getValidUrl = (url: string, type: string) => {
    if (!url) return '';
    if (type === 'email') return `mailto:${url}`;
    if (type === 'tel') return `tel:${url}`;
    if (type === 'text' && url.startsWith('@')) return `https://twitter.com/${url.substring(1)}`;
    if (!url.startsWith('http://') && !url.startsWith('https://')) return `https://${url}`;
    return url;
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
                    value={editData?.[field.key] || ''}
                    onChange={(e) => setEditData({ ...editData, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                  />
                ) : (
                  <div className="p-3 bg-muted rounded-md min-h-[44px] flex items-center">
                    {editData?.[field.key] ? (
                      <div className="flex items-center justify-between w-full">
                        <span>{editData[field.key]}</span>
                        {field.type !== 'tel' && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            asChild
                          >
                            <a 
                              href={getValidUrl(editData[field.key], field.type)}
                              target="_blank" 
                              rel="noopener noreferrer"
                            >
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
    </div>
  );
}