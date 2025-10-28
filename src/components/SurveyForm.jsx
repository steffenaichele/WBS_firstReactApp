const SurveyForm = () => {
	return (
		<div className="w-full max-w-md mx-auto mt-8 p-4 bg-white rounded-lg shadow-md">
			<form className="flex flex-wrap" action="">
				<label className="flex-1" htmlFor="name">
					Name
				</label>
				<input
					className="flex-2 h-10 my-2 bg-gray-100 rounded border border-gray-200 p-2"
					type="text"
					name="name"
					id="name"
					required
				/>
				<label className="flex-1" htmlFor="age">
					Age
				</label>
				<input
					className="flex-2 w-full h-10 my-2 bg-gray-100 rounded border border-gray-200 p-2"
					type="number"
					name="age"
					id="age"
					min="5"
					max="120"
					required
				/>
				<label className="inline" htmlFor="favColor">
					What's your favorite color?
				</label>
				<select
					className="block w-full h-10 my-2 bg-gray-100 rounded border border-gray-200 p-2"
					name="favColor"
					id="favColor">
					<option value="red">Red</option>
					<option value="green">Green</option>
					<option value="blue">Blue</option>
				</select>
				<label className="inline" htmlFor="rec">
					Would you recommend our site?
				</label>
				<input
					className="block h-10"
					type="checkbox"
					name="rec"
					id="rec"
				/>
				<button className="block w-full h-10 bg-blue-700 text-white text-center rounded-sm" type="submit">
					Submit
				</button>
			</form>
		</div>
	);
};

export default SurveyForm;
