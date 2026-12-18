const todoItem = (
  instruction,
  dueDate,
  priority = null,
  completed = false,
  addedDate = new Date(),
) => {
  setDueDate(dueDate);

  function getAddedDate() {
    return addedDate;
  }
  function getInstruction() {
    return instruction;
  }

  function getComplete() {
    return completed;
  }

  function getDueDate() {
    return dueDate;
  }

  function getPriority() {
    return priority;
  }
  function setInstruction(newInstruction) {
    instruction = newInstruction;
  }

  function setDueDate(newDueDate) {
    if (newDueDate instanceof Date) dueDate = newDueDate;
    else dueDate = null;
  }
  function setPriority(newPriority) {
    priority = newPriority;
  }

  function setComplete() {
    if (completed) completed = false;
    else completed = true;
  }

  function toJSON() {
    return {
      instruction: instruction,
      completed: completed,
      priority: priority,
      addedDate: addedDate,
      dueDate: dueDate,
    };
  }

  return {
    getInstruction,
    getComplete,
    getPriority,
    getAddedDate,
    getDueDate,
    setDueDate,
    setPriority,
    setInstruction,
    setComplete,
    toJSON,
  };
};

const projectTasks = (projectName) => {
  let todos = [];

  function addTodo(todo) {
    todos.push(todo);
  }
  function deleteTodo(instruction) {
    for (let i = 0; i < todos.length; i++) {
      if (todos[i].getInstruction() == instruction) {
        todos.splice(i, 1);
      }
    }
  }

  function getTodos() {
    return todos;
  }

  function getProjectName() {
    return projectName;
  }

  function setProjectName(newProjectName) {
    projectName = newProjectName;
  }

  return { getProjectName, getTodos, setProjectName, addTodo, deleteTodo };
};

function buildTODO(JSONString) {
  let todoObject = JSON.parse(JSONString);

  return todoItem(
    todoObject.instruction,
    todoObject.dueDate,
    todoObject.priority,
    todoObject.completed,
    todoObject.addedDate,
    todoObject.dueDate,
  );
}

let testTD = todoItem("first");
testTD.setInstruction("new inst.");

let stringTestTD = JSON.stringify(testTD);

let projectTest = projectTasks("test");
projectTest.addTodo(buildTODO(stringTestTD));

projectTest.addTodo(todoItem("get ball"));
projectTest.deleteTodo("get ball");

console.log(projectTest.getTodos().length);
