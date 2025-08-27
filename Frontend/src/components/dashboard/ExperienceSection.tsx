import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface ExperienceData {
  _id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  duration: string;
}

export const ExperienceSection: React.FC = () => {
  const [data, setData] = useState<ExperienceData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/experience")
      .then((res) => {
        console.log("API Response:", res.data);

        // ✅ Handle safe assignment
        if (Array.isArray(res.data)) {
          setData(res.data);
        } else if (res.data.data && Array.isArray(res.data.data)) {
          setData(res.data.data);
        } else if (res.data && typeof res.data === "object") {
          setData([res.data]);
        } else {
          setData([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching experience:", err);
        setData([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Loading experience...</p>;
  }

  return (
    <section className="p-6 space-y-4">
      <h2 className="text-2xl font-bold">Experience</h2>

      {Array.isArray(data) && data.length > 0 ? (
        data.map((exp) => (
          <Card key={exp._id} className="shadow-md">
            <CardHeader>
              <CardTitle>{exp.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                <strong>Company:</strong> {exp.company}
              </p>
              <p>
                <strong>Location:</strong> {exp.location}
              </p>
              <p>
                <strong>Duration:</strong> {exp.duration}
              </p>
              <p>{exp.description}</p>
            </CardContent>
          </Card>
        ))
      ) : (
        <p>No experience data available.</p>
      )}
    </section>
  );
};
;
