import React from 'react'
import Card from './components/Card.jsx'
import Nav from './components/Nav.jsx'
const App = () => {
  const videos = [
  {
    id: 1,
    title: "React JS Full Course 2026",
    channel: "CodeWithHarry",
    views: "1.2M views",
    uploaded: "2 months ago",
    duration: "4:35:12",
    thumbnail: "https://picsum.photos/id/180/400/225",
  },
  {
    id: 2,
    title: "JavaScript Complete Tutorial",
    channel: "Apna College",
    views: "950K views",
    uploaded: "3 weeks ago",
    duration: "3:15:40",
    thumbnail: "https://picsum.photos/id/1/400/225",
  },
  {
    id: 3,
    title: "Build Netflix Clone",
    channel: "Code Step By Step",
    views: "540K views",
    uploaded: "5 days ago",
    duration: "2:10:18",
    thumbnail: "https://picsum.photos/id/20/400/225",
  },
  {
    id: 4,
    title: "Tailwind CSS Crash Course",
    channel: "Programming with Mosh",
    views: "780K views",
    uploaded: "1 month ago",
    duration: "2:45:15",
    thumbnail: "https://picsum.photos/id/30/400/225",
  },
  {
    id: 5,
    title: "Node.js Beginner Guide",
    channel: "Traversy Media",
    views: "1.5M views",
    uploaded: "6 months ago",
    duration: "1:58:30",
    thumbnail: "https://picsum.photos/id/42/400/225",
  },
  {
    id: 6,
    title: "MongoDB Complete Course",
    channel: "freeCodeCamp",
    views: "2.3M views",
    uploaded: "1 year ago",
    duration: "3:42:10",
    thumbnail: "https://picsum.photos/id/48/400/225",
  },
  {
    id: 7,
    title: "Redux Toolkit Explained",
    channel: "Hitesh Choudhary",
    views: "320K views",
    uploaded: "2 weeks ago",
    duration: "1:20:50",
    thumbnail: "https://picsum.photos/id/60/400/225",
  },
  {
    id: 8,
    title: "Next.js Portfolio Project",
    channel: "JavaScript Mastery",
    views: "610K views",
    uploaded: "4 months ago",
    duration: "2:30:45",
    thumbnail: "https://picsum.photos/id/70/400/225",
  },
  {
    id: 9,
    title: "DSA Roadmap for Placements",
    channel: "Love Babbar",
    views: "2.8M views",
    uploaded: "8 months ago",
    duration: "2:05:35",
    thumbnail: "https://picsum.photos/id/80/400/225",
  },
  {
    id: 10,
    title: "HTML & CSS Projects",
    channel: "CodeWithHarry",
    views: "690K views",
    uploaded: "4 months ago",
    duration: "2:55:18",
    thumbnail: "https://picsum.photos/id/90/400/225",
  },
  {
    id: 11,
    title: "Weather App using React",
    channel: "GreatStack",
    views: "280K views",
    uploaded: "10 days ago",
    duration: "58:45",
    thumbnail: "https://picsum.photos/id/100/400/225",
  },
  {
    id: 12,
    title: "Complete MERN Stack Project",
    channel: "Clever Programmer",
    views: "1.3M views",
    uploaded: "7 months ago",
    duration: "5:10:22",
    thumbnail: "https://picsum.photos/id/110/400/225",
  },
  {
  id: 13,
  title: "React Router DOM Complete Guide",
  channel: "Hitesh Choudhary",
  views: "425K views",
  uploaded: "3 weeks ago",
  duration: "1:45:18",
  thumbnail: "https://picsum.photos/id/120/400/225",
},
{
  id: 14,
  title: "Master CSS Flexbox in 1 Hour",
  channel: "Kevin Powell",
  views: "890K views",
  uploaded: "5 months ago",
  duration: "1:02:40",
  thumbnail: "https://picsum.photos/id/130/400/225",
},
{
  id: 15,
  title: "JavaScript ES6 Features Explained",
  channel: "Akshay Saini",
  views: "1.1M views",
  uploaded: "1 year ago",
  duration: "2:12:35",
  thumbnail: "https://picsum.photos/id/140/400/225",
},
{
  id: 16,
  title: "Git & GitHub Crash Course",
  channel: "freeCodeCamp",
  views: "2.5M views",
  uploaded: "2 years ago",
  duration: "1:40:15",
  thumbnail: "https://picsum.photos/id/150/400/225",
},
{
  id: 17,
  title: "Build an E-Commerce Website",
  channel: "GreatStack",
  views: "580K views",
  uploaded: "4 months ago",
  duration: "3:20:12",
  thumbnail: "https://picsum.photos/id/160/400/225",
},
{
  id: 18,
  title: "Firebase Authentication Tutorial",
  channel: "Codevolution",
  views: "310K views",
  uploaded: "2 months ago",
  duration: "1:18:42",
  thumbnail: "https://picsum.photos/id/170/400/225",
},
{
  id: 19,
  title: "Responsive Web Design Masterclass",
  channel: "Traversy Media",
  views: "970K views",
  uploaded: "8 months ago",
  duration: "2:08:55",
  thumbnail: "https://picsum.photos/id/180/400/225",
},
{
  id: 20,
  title: "React Context API Explained",
  channel: "Net Ninja",
  views: "460K views",
  uploaded: "6 months ago",
  duration: "1:25:20",
  thumbnail: "https://picsum.photos/id/190/400/225",
},
{
  id: 21,
  title: "Next.js Authentication Project",
  channel: "JavaScript Mastery",
  views: "715K views",
  uploaded: "2 months ago",
  duration: "2:55:30",
  thumbnail: "https://picsum.photos/id/200/400/225",
},
{
  id: 22,
  title: "Build a Chat App with MERN",
  channel: "Clever Programmer",
  views: "845K views",
  uploaded: "5 months ago",
  duration: "4:18:10",
  thumbnail: "https://picsum.photos/id/210/400/225",
},
{
  id: 23,
  title: "Top 50 JavaScript Interview Questions",
  channel: "Apna College",
  views: "1.7M views",
  uploaded: "7 months ago",
  duration: "2:32:48",
  thumbnail: "https://picsum.photos/id/220/400/225",
},
{
  id: 24,
  title: "Complete React Project from Scratch",
  channel: "CodeWithHarry",
  views: "1.3M views",
  uploaded: "9 months ago",
  duration: "5:08:15",
  thumbnail: "https://picsum.photos/id/230/400/225",
},
];
 return (
    <div className='App'>
      <Nav />
      {videos.map((element)=>( 
        <Card
         image={element.thumbnail}
         duration={element.duration}
         title={element.title}
         channel={element.channel}
         views={element.views}
         uploaded={element.uploaded}
         />
      ))}
    </div>
  )
}

export default App
