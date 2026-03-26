import { users } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Star, Mail, Phone, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageModal } from '@/components/message-modal';

export default function ProfilePage({ params }: { params: { id: string } }) {
  const user = users.find((u) => u.id === params.id);

  if (!user) {
    notFound();
  }

  const userImage = PlaceHolderImages.find((img) => img.id === user.id);

  return (
    <div className="container py-12">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card className="overflow-hidden">
            <CardContent className="pt-6 text-center">
              {userImage && (
                <Image
                  src={userImage.imageUrl}
                  alt={user.name}
                  width={150}
                  height={150}
                  className="mx-auto mb-4 rounded-full border-4 border-background object-cover shadow-lg"
                  data-ai-hint={userImage.imageHint}
                />
              )}
              <h1 className="text-2xl font-bold font-headline">{user.name}</h1>
              <p className="text-muted-foreground">{user.role === 'freelancer' ? 'Top Rated Freelancer' : 'Client'}</p>
              <div className="flex items-center justify-center gap-1 mt-2 text-sm text-muted-foreground">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-foreground">4.9</span>
                <span className="text-muted-foreground">(120 reviews)</span>
              </div>
              <div className="flex items-center justify-center gap-1 mt-1 text-sm text-muted-foreground">
                <span className="font-bold text-foreground">{user.bidsCount || 0}</span>
                <span className="text-muted-foreground">Total Bids</span>
              </div>
              <MessageModal userName={user.name} receiverId={user.id} />
            </CardContent>
          </Card>
          <Card className="mt-6">
              <CardHeader>
                  <CardTitle className="font-headline text-lg">Contact Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className='flex items-center gap-4'>
                    <Mail className="h-5 w-5 text-muted-foreground"/>
                    <span className="text-foreground">{user.email}</span>
                </div>
                 <div className='flex items-center gap-4'>
                    <Phone className="h-5 w-5 text-muted-foreground"/>
                    <span className="text-foreground">+1 234 567 890</span>
                </div>
                 <div className='flex items-center gap-4'>
                    <MapPin className="h-5 w-5 text-muted-foreground"/>
                    <span className="text-foreground">San Francisco, CA</span>
                </div>
              </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">About Me</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{user.bio}</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Skills</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                     {user.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                    {user.skills.length === 0 && <p className="text-muted-foreground">No skills listed.</p>}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Projects History</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Project history will be shown here.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
