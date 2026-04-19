function StudentRow({ student, updateScore }) {
  const isPass = student.score >= 40;

  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.score}</td>
      <td className={isPass ? "pass" : "fail"}>
        {isPass ? "PASS" : "FAIL"}
      </td>
      <td>
        <input
          type="number"
          defaultValue={student.score}
          onChange={(e) => updateScore(student.id, e.target.value)}
        />
      </td>
    </tr>
  );
}

export default StudentRow;