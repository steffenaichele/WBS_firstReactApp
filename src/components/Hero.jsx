import { studentList as studentListData } from "../assets/studentList.jsx";
import StudentCard from "./StudentCard";
import SurveyForm from "./SurveyForm.jsx";

const Hero = ({ studentList = studentListData }) => {

    return (
		<section className=" my-8">
			<h1 className="text-4xl font-bold mb-4">HI!:))</h1>
			<p className="text-lg text-gray-700">
				i don't know what i should write.
			</p>
            <SurveyForm />
			<div className="mt-8 flex flex-wrap gap-6">
				{studentList.map((student) => (
					<StudentCard key={student.id} student={student} />
				))}
			</div>
		</section>
	);
}

export default Hero;