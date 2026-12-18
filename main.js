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

  function getTodos() {
    return todos;
  }

  function getProjectName() {
    return projectName;
  }

  function setProjectName(newProjectName) {
    projectName = newProjectName;
  }

  return { getProjectName, getTodos, setProjectName, addTodo };
};

/**
 *
 * need to make a function to hold all projects
 * a list of all project, this will be made on its own on load and be stored in local storage
 */

// due date
// date added
// need to make 1 single project board so it can hold ALL projects
/**
 * const projectBoard = [];

let project = projectTasks("movie");

project.addTodo("mop floor", new Date());
project.addTodo("mop floor", new Date());
console.log(project.todos);

let string_project = JSON.stringify(project);
localStorage.setItem(`${project.projectName}`, string_project);

console.log(string_project);

 */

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
