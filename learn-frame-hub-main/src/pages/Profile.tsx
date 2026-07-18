import { useState, useEffect } from 'react';
import Layout from '@/components/Layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { useProgress } from '@/contexts/ProgressContext';
import { useToast } from '@/hooks/use-toast';
import { Edit2, Mail, MapPin, Calendar, Award, BookOpen, Clock, Save, User } from 'lucide-react';
import { coursesData } from '@/data/coursesData';

const Profile = () => {
  const { user } = useAuth();
  const { courseProgress, totalCoursesEnrolled, totalCoursesCompleted, totalLearningTime } = useProgress();
  const { toast } = useToast();
  
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '',
    title: '',
    bio: '',
    location: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    education: '',
    experience: '',
    company: '',
    jobTitle: '',
    yearsOfExperience: 0,
    skills: [],
    certifications: [],
    languages: [],
    linkedinProfile: '',
    githubProfile: '',
    portfolioWebsite: '',
    timezone: '',
    interests: [],
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    emergencyContact: {
      name: '',
      relationship: '',
      phone: ''
    },
    socialMedia: {
      twitter: '',
      instagram: ''
    },
    joinDate: new Date()
  });
  
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);

  // Load user profile data
  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.id) return;
      
      try {
        const response = await fetch(`/api/profile/${user.id}`);
        if (response.ok) {
          const profileData = await response.json();
          setProfile({
            firstName: profileData.firstName || user.name?.split(' ')[0] || 'User',
            lastName: profileData.lastName || user.name?.split(' ')[1] || '',
            email: user.email || profileData.email || '',
            title: profileData.title || 'Student',
            bio: profileData.bio || 'Learning enthusiast exploring new technologies.',
            location: profileData.location || '',
            phone: profileData.phone || '',
            dateOfBirth: profileData.dateOfBirth || '',
            gender: profileData.gender || '',
            education: profileData.education || '',
            experience: profileData.experience || '',
            company: profileData.company || '',
            jobTitle: profileData.jobTitle || '',
            yearsOfExperience: profileData.yearsOfExperience || 0,
            skills: profileData.skills || [],
            certifications: profileData.certifications || [],
            languages: profileData.languages || [],
            linkedinProfile: profileData.linkedinProfile || '',
            githubProfile: profileData.githubProfile || '',
            portfolioWebsite: profileData.portfolioWebsite || '',
            timezone: profileData.timezone || '',
            interests: profileData.interests || [],
            address: profileData.address || {
              street: '',
              city: '',
              state: '',
              zipCode: '',
              country: ''
            },
            emergencyContact: profileData.emergencyContact || {
              name: '',
              relationship: '',
              phone: ''
            },
            socialMedia: profileData.socialMedia || {
              twitter: '',
              instagram: ''
            },
            joinDate: new Date(profileData.createdAt || Date.now())
          });
        }
      } catch (error) {
        console.error('Failed to load profile:', error);
        // Set default values based on user data
        setProfile(prev => ({
          ...prev,
          firstName: user.name?.split(' ')[0] || 'User',
          lastName: user.name?.split(' ')[1] || '',
          email: user.email || '',
          skills: [],
          certifications: [],
          languages: [],
          interests: [],
          address: {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: ''
          },
          emergencyContact: {
            name: '',
            relationship: '',
            phone: ''
          },
          socialMedia: {
            twitter: '',
            instagram: ''
          }
        }));
      } finally {
        setProfileLoading(false);
      }
    };
    
    loadProfile();
  }, [user]);
  
  const enrolledCourses = coursesData.filter(course => 
    courseProgress[course.id] !== undefined
  );

  const completedCourses = Object.values(courseProgress).filter(course => 
    course.progress === 100
  ).length;

  if (profileLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <User className="h-12 w-12 mx-auto mb-4 animate-pulse text-muted-foreground" />
              <p className="text-muted-foreground">Loading profile...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card>
              <CardContent className="p-6 text-center">
                <div className="relative inline-block mb-4">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src="" />
                    <AvatarFallback className="text-lg font-semibold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <Button size="sm" variant="outline" className="absolute -bottom-2 -right-2 rounded-full p-2">
                    <Edit2 className="h-3 w-3" />
                  </Button>
                </div>
                
                <h2 className="text-xl font-bold mb-1">{profile.firstName} {profile.lastName}</h2>
                <p className="text-muted-foreground mb-4">{profile.title}</p>
                
                <div className="space-y-2 text-sm">
                  {profile.email && (
                    <div className="flex items-center justify-center text-muted-foreground">
                      <Mail className="h-4 w-4 mr-2" />
                      {profile.email}
                    </div>
                  )}
                  {(profile.location || profile.address.city) && (
                    <div className="flex items-center justify-center text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2" />
                      {profile.location || `${profile.address.city}${profile.address.state ? ', ' + profile.address.state : ''}`}
                    </div>
                  )}
                  <div className="flex items-center justify-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    Joined {profile.joinDate.toLocaleDateString()}
                  </div>
                </div>
                
                {/* Social Links */}
                {(profile.linkedinProfile || profile.githubProfile || profile.portfolioWebsite) && (
                  <div className="flex justify-center space-x-2 mt-4">
                    {profile.linkedinProfile && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={profile.linkedinProfile} target="_blank" rel="noopener noreferrer">
                          LinkedIn
                        </a>
                      </Button>
                    )}
                    {profile.githubProfile && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={profile.githubProfile} target="_blank" rel="noopener noreferrer">
                          GitHub
                        </a>
                      </Button>
                    )}
                    {profile.portfolioWebsite && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={profile.portfolioWebsite} target="_blank" rel="noopener noreferrer">
                          Portfolio
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Learning Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Learning Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Enrolled Courses</span>
                  </div>
                  <span className="font-semibold">{totalCoursesEnrolled}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Award className="h-4 w-4 mr-2 text-success" />
                    <span className="text-sm">Completed</span>
                  </div>
                  <span className="font-semibold">{totalCoursesCompleted}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-accent" />
                    <span className="text-sm">Learning Hours</span>
                  </div>
                  <span className="font-semibold">{totalLearningTime.toFixed(1)}h</span>
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Skills & Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.length > 0 ? (
                    profile.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">{skill}</Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No skills added yet</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Professional Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {profile.company && (
                  <div>
                    <span className="font-medium">Company:</span>
                    <p className="text-muted-foreground">{profile.company}</p>
                  </div>
                )}
                {profile.yearsOfExperience > 0 && (
                  <div>
                    <span className="font-medium">Experience:</span>
                    <p className="text-muted-foreground">{profile.yearsOfExperience} years</p>
                  </div>
                )}
                {profile.languages.length > 0 && (
                  <div>
                    <span className="font-medium">Languages:</span>
                    <p className="text-muted-foreground">{profile.languages.join(', ')}</p>
                  </div>
                )}
                {profile.timezone && (
                  <div>
                    <span className="font-medium">Timezone:</span>
                    <p className="text-muted-foreground">{profile.timezone.replace('_', ' ')}</p>
                  </div>
                )}
                {profile.certifications.length > 0 && (
                  <div>
                    <span className="font-medium">Certifications:</span>
                    <p className="text-muted-foreground">{profile.certifications.length} earned</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Certifications */}
            {profile.certifications.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Certifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {profile.certifications.map((cert, index) => (
                      <div key={index} className="flex items-center p-2 bg-muted/50 rounded">
                        <Award className="h-4 w-4 mr-2 text-primary" />
                        <span className="text-sm">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Interests */}
            {profile.interests.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Interests & Hobbies</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.map((interest, index) => (
                      <Badge key={index} variant="outline">{interest}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="settings" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="settings">Basic Info</TabsTrigger>
                <TabsTrigger value="professional">Professional</TabsTrigger>
                <TabsTrigger value="courses">My Courses</TabsTrigger>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
              </TabsList>

              {/* Basic Info Tab */}
              <TabsContent value="settings">
                <Card>
                  <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input 
                          id="firstName" 
                          value={profile.firstName}
                          onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input 
                          id="lastName" 
                          value={profile.lastName}
                          onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          value={profile.email}
                          onChange={(e) => setProfile({...profile, email: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone" 
                          value={profile.phone}
                          onChange={(e) => setProfile({...profile, phone: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input 
                          id="dateOfBirth" 
                          type="date"
                          value={profile.dateOfBirth}
                          onChange={(e) => setProfile({...profile, dateOfBirth: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <select 
                          id="gender" 
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                          value={profile.gender}
                          onChange={(e) => setProfile({...profile, gender: e.target.value})}
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                          <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea 
                        id="bio" 
                        value={profile.bio}
                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <Label>Address</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <Input 
                          placeholder="Street Address"
                          value={profile.address.street}
                          onChange={(e) => setProfile({...profile, address: {...profile.address, street: e.target.value}})}
                        />
                        <Input 
                          placeholder="City"
                          value={profile.address.city}
                          onChange={(e) => setProfile({...profile, address: {...profile.address, city: e.target.value}})}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <Input 
                          placeholder="State"
                          value={profile.address.state}
                          onChange={(e) => setProfile({...profile, address: {...profile.address, state: e.target.value}})}
                        />
                        <Input 
                          placeholder="ZIP Code"
                          value={profile.address.zipCode}
                          onChange={(e) => setProfile({...profile, address: {...profile.address, zipCode: e.target.value}})}
                        />
                        <Input 
                          placeholder="Country"
                          value={profile.address.country}
                          onChange={(e) => setProfile({...profile, address: {...profile.address, country: e.target.value}})}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <Label>Emergency Contact</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <Input 
                          placeholder="Contact Name"
                          value={profile.emergencyContact.name}
                          onChange={(e) => setProfile({...profile, emergencyContact: {...profile.emergencyContact, name: e.target.value}})}
                        />
                        <Input 
                          placeholder="Relationship"
                          value={profile.emergencyContact.relationship}
                          onChange={(e) => setProfile({...profile, emergencyContact: {...profile.emergencyContact, relationship: e.target.value}})}
                        />
                      </div>
                      <Input 
                        placeholder="Emergency Phone"
                        value={profile.emergencyContact.phone}
                        onChange={(e) => setProfile({...profile, emergencyContact: {...profile.emergencyContact, phone: e.target.value}})}
                      />
                    </div>
                    
                    <Button 
                      className="w-full" 
                      onClick={async () => {
                        if (!user?.id) return;
                        
                        setLoading(true);
                        try {
                          const response = await fetch(`/api/profile/${user.id}`, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(profile)
                          });
                          
                          if (response.ok) {
                            toast({ title: 'Profile updated successfully!' });
                          } else {
                            throw new Error('Failed to update profile');
                          }
                        } catch (error) {
                          toast({ 
                            title: 'Error updating profile', 
                            description: 'Please try again later.',
                            variant: 'destructive'
                          });
                        } finally {
                          setLoading(false);
                        }
                      }}
                      disabled={loading || !user?.id}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Professional Tab */}
              <TabsContent value="professional">
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Professional Title</Label>
                        <Input 
                          id="title" 
                          value={profile.title}
                          onChange={(e) => setProfile({...profile, title: e.target.value})}
                          placeholder="e.g., Full Stack Developer"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company</Label>
                        <Input 
                          id="company" 
                          value={profile.company}
                          onChange={(e) => setProfile({...profile, company: e.target.value})}
                          placeholder="Current company"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="jobTitle">Job Title</Label>
                        <Input 
                          id="jobTitle" 
                          value={profile.jobTitle}
                          onChange={(e) => setProfile({...profile, jobTitle: e.target.value})}
                          placeholder="Your current job title"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="yearsOfExperience">Years of Experience</Label>
                        <Input 
                          id="yearsOfExperience" 
                          type="number"
                          min="0"
                          value={profile.yearsOfExperience}
                          onChange={(e) => setProfile({...profile, yearsOfExperience: parseInt(e.target.value) || 0})}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="education">Education</Label>
                      <Input 
                        id="education" 
                        value={profile.education}
                        onChange={(e) => setProfile({...profile, education: e.target.value})}
                        placeholder="Your highest education qualification"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="experience">Experience Details</Label>
                      <Textarea 
                        id="experience" 
                        value={profile.experience}
                        onChange={(e) => setProfile({...profile, experience: e.target.value})}
                        placeholder="Describe your professional experience..."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="skills">Skills (comma-separated)</Label>
                      <Textarea 
                        id="skills" 
                        value={profile.skills.join(', ')}
                        onChange={(e) => setProfile({...profile, skills: e.target.value.split(',').map(s => s.trim()).filter(s => s)})}
                        placeholder="React.js, Node.js, JavaScript, Python..."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="certifications">Certifications (comma-separated)</Label>
                      <Textarea 
                        id="certifications" 
                        value={profile.certifications.join(', ')}
                        onChange={(e) => setProfile({...profile, certifications: e.target.value.split(',').map(s => s.trim()).filter(s => s)})}
                        placeholder="AWS Cloud Practitioner, Google Analytics..."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="languages">Languages (comma-separated)</Label>
                      <Input 
                        id="languages" 
                        value={profile.languages.join(', ')}
                        onChange={(e) => setProfile({...profile, languages: e.target.value.split(',').map(s => s.trim()).filter(s => s)})}
                        placeholder="English, Hindi, Spanish..."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="interests">Interests & Hobbies (comma-separated)</Label>
                      <Input 
                        id="interests" 
                        value={profile.interests.join(', ')}
                        onChange={(e) => setProfile({...profile, interests: e.target.value.split(',').map(s => s.trim()).filter(s => s)})}
                        placeholder="Web Development, Photography, Reading..."
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <Label>Professional Links</Label>
                      <div className="space-y-3">
                        <Input 
                          placeholder="LinkedIn Profile URL"
                          value={profile.linkedinProfile}
                          onChange={(e) => setProfile({...profile, linkedinProfile: e.target.value})}
                        />
                        <Input 
                          placeholder="GitHub Profile URL"
                          value={profile.githubProfile}
                          onChange={(e) => setProfile({...profile, githubProfile: e.target.value})}
                        />
                        <Input 
                          placeholder="Portfolio Website URL"
                          value={profile.portfolioWebsite}
                          onChange={(e) => setProfile({...profile, portfolioWebsite: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <Label>Social Media</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <Input 
                          placeholder="Twitter Handle"
                          value={profile.socialMedia.twitter}
                          onChange={(e) => setProfile({...profile, socialMedia: {...profile.socialMedia, twitter: e.target.value}})}
                        />
                        <Input 
                          placeholder="Instagram Handle"
                          value={profile.socialMedia.instagram}
                          onChange={(e) => setProfile({...profile, socialMedia: {...profile.socialMedia, instagram: e.target.value}})}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <select 
                        id="timezone" 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                        value={profile.timezone}
                        onChange={(e) => setProfile({...profile, timezone: e.target.value})}
                      >
                        <option value="">Select Timezone</option>
                        <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                        <option value="America/New_York">America/New_York (EST)</option>
                        <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
                        <option value="Europe/London">Europe/London (GMT)</option>
                        <option value="Europe/Berlin">Europe/Berlin (CET)</option>
                        <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                        <option value="Australia/Sydney">Australia/Sydney (AEST)</option>
                      </select>
                    </div>
                    
                    <Button 
                      className="w-full" 
                      onClick={async () => {
                        if (!user?.id) return;
                        
                        setLoading(true);
                        try {
                          const response = await fetch(`/api/profile/${user.id}`, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(profile)
                          });
                          
                          if (response.ok) {
                            toast({ title: 'Professional information updated successfully!' });
                          } else {
                            throw new Error('Failed to update profile');
                          }
                        } catch (error) {
                          toast({ 
                            title: 'Error updating profile', 
                            description: 'Please try again later.',
                            variant: 'destructive'
                          });
                        } finally {
                          setLoading(false);
                        }
                      }}
                      disabled={loading || !user?.id}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {loading ? 'Saving...' : 'Save Professional Info'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* My Courses Tab */}
              <TabsContent value="courses">
                <Card>
                  <CardHeader>
                    <CardTitle>My Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {enrolledCourses.map((course) => {
                        const progress = courseProgress[course.id]?.progress || 0;
                        return (
                          <div key={course.id} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-4">
                                <img 
                                  src={course.thumbnail} 
                                  alt={course.title}
                                  className="w-16 h-16 rounded-lg object-cover"
                                />
                                <div>
                                  <h3 className="font-medium">{course.title}</h3>
                                  <p className="text-sm text-muted-foreground">{course.category}</p>
                                  <Badge variant={progress === 100 ? "default" : "secondary"} className="text-xs mt-1">
                                    {progress === 100 ? 'Completed' : 'In Progress'}
                                  </Badge>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                {progress === 100 ? 'Review' : 'Continue'}
                              </Button>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Progress</span>
                                <span>{progress}%</span>
                              </div>
                              <Progress value={progress} className="h-2" />
                            </div>
                          </div>
                        );
                      })}
                      
                      {enrolledCourses.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>No courses enrolled yet</p>
                          <p className="text-sm">Start learning by enrolling in a course!</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Certificates Tab */}
              <TabsContent value="certificates">
                <Card>
                  <CardHeader>
                    <CardTitle>Certificates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.values(courseProgress)
                        .filter(course => course.progress === 100)
                        .map((courseProgressItem) => {
                          const course = coursesData.find(c => c.id === courseProgressItem.courseId);
                          if (!course) return null;
                          
                          return (
                            <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                                  <Award className="h-6 w-6 text-success" />
                                </div>
                                <div>
                                  <h3 className="font-medium">{course.title}</h3>
                                  <p className="text-sm text-muted-foreground">
                                    Completed on {courseProgressItem.lastAccessed.toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                Download
                              </Button>
                            </div>
                          );
                        })}
                      
                      {totalCoursesCompleted === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          <Award className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>No certificates yet</p>
                          <p className="text-sm">Complete a course to earn your first certificate!</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;