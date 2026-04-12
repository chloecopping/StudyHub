function handleSubmit(e) {
      e.preventDefault();

      const studentID = document.getElementById("studentID").value
      const password = document.getElementById("password").value

      if (studentID.length === 7 && password.length > 0) {
        window.location.href = "index.html";
      } 
      else {
        alert("Invalid login");
      }

}

