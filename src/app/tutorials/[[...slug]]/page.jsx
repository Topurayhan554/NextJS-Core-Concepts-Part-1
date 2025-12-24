import Title from "@/components/Title";
import React from "react";

const TutorialPage = async ({ params }) => {
  // const result = await params;
  // console.log(result);
  const { slug } = await params;
  const [technology, topic, page_no, subject] = slug;
  return (
    <div>
      <Title>{technology} tutorial</Title>
      <h2>{topic}</h2>
      <div className="flex justify-between items-center gap-5">
        <h3 className="text-4xl font-bold">{subject}</h3>
        <p>Page No. {page_no}</p>
      </div>
      this is tutorial page
    </div>
  );
};

export default TutorialPage;
