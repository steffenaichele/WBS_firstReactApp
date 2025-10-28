const StudentCard = ({ student }) => {
	const grad = {};

	if (student.graduate == true) {
		grad.label = "Graduated";
		grad.className = "bg-green-700 text-white px-2 py-1 rounded-md text-xs";
	} else {
		grad.label = "In Progress";
		grad.className = "bg-blue-500 text-white px-2 py-1 rounded-md text-xs";
	}

	return (
		<div
			id={"student-" + String(student.id)}
			className="w-60 h-fit p-1 bg-gray-100 rounded-lg shadow-md overflow-hidden">
			<div className="relative h-20 grid grid-cols-[80px_1fr] rounded-2xl">
				<img className="size-20 rounded-sm" src={student.picture}></img>
				<div className="flex flex-col justify-start items-start p-2">
					<div className="flex flex-wrap gap-1 justify-baseline">
						<h2 className="text-lg font-bold leading-none">
							{student.firstName} {student.lastName}
						</h2>
						<h6 className="text-sm font-light italic text-gray-600 leading-none">
							{student.age}
						</h6>
					</div>
					<p className="text-sm">{student.city}</p>
				</div>
			</div>
			<div>
				<p className="text-sm">Course: {student.course}</p>
					<span className={grad.className}>{grad.label}</span>
			</div>
		</div>
	);
};

export default StudentCard;
