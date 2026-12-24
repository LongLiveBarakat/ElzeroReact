import { useParams } from "react-router";

function CourseDetails() {
  console.log(useParams());

  const { id } = useParams();

  return <h1>This Course ID is: {id} </h1>;
}

export default CourseDetails;
