// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
const form = document.getElementById('addForm')
const table = document.getElementById('employees')
const empCountOutput = document.getElementById('empCount')
// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let empCount = 0

// ADD EMPLOYEE
form.addEventListener('submit', (e) => {
    // PREVENT FORM SUBMISSION
    e.preventDefault()
    // GET THE VALUES FROM THE TEXT BOXES
    const empId = document.getElementById('id').value
    const empName = document.getElementById('name').value
    const empExt = document.getElementById('extension').value
    const empEmail = document.getElementById('email').value
    const empDept = document.getElementById('department').value

    // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
    const newRow = table.insertRow()

    // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
    const cellID = newRow.insertCell()
    const cellName = newRow.insertCell()
    const cellExt = newRow.insertCell()
    const cellEmail = newRow.insertCell()
    const cellDept = newRow.insertCell()
    const cellDelete = newRow.insertCell()

    // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
    cellID.appendChild(document.createTextNode(empId))
    cellName.appendChild(document.createTextNode(empName))
    cellExt.appendChild(document.createTextNode(empExt))
    cellEmail.appendChild(document.createTextNode(empEmail))
    cellDept.appendChild(document.createTextNode(empDept))

    // CREATE THE DELETE BUTTON
    const deleteBtn = document.createElement('button')
    deleteBtn.className = 'btn btn-danger float-right'
    deleteBtn.textContent = 'X'
    cellDelete.appendChild(deleteBtn)

    // RESET THE FORM
    form.reset()

    // SET FOCUS BACK TO THE ID TEXT BOX
    document.getElementById('id').focus()

    // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
    empCount++
    empCountOutput.textContent = `(${empCount})`

})

// DELETE EMPLOYEE
// event listener for when bubbling up 
table.addEventListener('click', (e) => {
    if (e.target.textContent === 'X') {
        if (confirm('Do you want to delete this employee?')) {
            const rowNum = e.target.parentElement.parentElement.rowIndex
            table.deleteRow(rowNum)
            empCount--
            empCountOutput.textContent = `(${empCount})`
        }
    }
})
