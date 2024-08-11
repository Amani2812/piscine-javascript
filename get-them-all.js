// Function 1: Get all architects and non-architects
export const getArchitects = () => {
  const allPeople = document.querySelectorAll('a');
  const architects = [];
  const nonArchitects = [];

  allPeople.forEach(person => {
      if (person.classList.contains('architect')) {
          architects.push(person);
      } else {
          nonArchitects.push(person);
      }
  });

  return [architects, nonArchitects];
};

// Function 2: Get classical and non-classical architects
export const getClassical = () => {
  const [architects] = getArchitects();
  const classicalArchitects = [];
  const nonClassicalArchitects = [];

  architects.forEach(architect => {
      if (architect.classList.contains('classical')) {
          classicalArchitects.push(architect);
      } else {
          nonClassicalArchitects.push(architect);
      }
  });

  return [classicalArchitects, nonClassicalArchitects];
};

// Function 3: Get active and non-active classical architects
export const getActive = () => {
  const [classicalArchitects] = getClassical();
  const activeClassicalArchitects = [];
  const nonActiveClassicalArchitects = [];

  classicalArchitects.forEach(architect => {
      if (architect.classList.contains('active')) {
          activeClassicalArchitects.push(architect);
      } else {
          nonActiveClassicalArchitects.push(architect);
      }
  });

  return [activeClassicalArchitects, nonActiveClassicalArchitects];
};

// Function 4: Identify Bonanno Pisano and remaining active classical architects
export const getBonannoPisano = () => {
  const [activeClassicalArchitects] = getActive();
  let bonannoPisano = null;
  const remainingArchitects = [];

  activeClassicalArchitects.forEach(architect => {
      if (architect.id === 'BonannoPisano') {
          bonannoPisano = architect;
      } else {
          remainingArchitects.push(architect);
      }
  });

  return [bonannoPisano, remainingArchitects];
};
