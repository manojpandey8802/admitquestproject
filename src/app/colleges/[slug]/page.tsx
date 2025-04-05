"use client";
import { useParams } from 'next/navigation';
import CollegeListing from '../components/collegeListing/collegeListing/CollegeListing';

const CollegesPage = () => {
  const { slug } = useParams();
  
  // Parse the slug to get course and state
  const [courseName, stateName] = (slug as string).split('-').map(part => 
    part.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  );

  return (
    <div>
      <h1>Colleges</h1>
      <p>Course: {courseName}</p>
      <p>State: {stateName}</p>
      <CollegeListing/>
      {/* Add your colleges list component here */}
    </div>
  );
};

export default CollegesPage;