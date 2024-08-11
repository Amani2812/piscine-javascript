export const getArchitects = () => {
  // Select all the <a> elements in the document
  const allPeople = document.querySelectorAll('a');
  
  // Filter out the architects based on the 'architect' class
  const architects = Array.from(allPeople).filter(person => person.classList.contains('architect'));
  
  // Filter out the non-architects
  const nonArchitects = Array.from(allPeople).filter(person => !person.classList.contains('architect'));
  
  return [architects, nonArchitects];
};

export const getClassical = () => {
  // Get all architects
  const [architects] = getArchitects();
  
  // Filter out the classical architects based on the 'classical' class
  const classicalArchitects = architects.filter(architect => architect.classList.contains('classical'));
  
  // Filter out the non-classical architects
  const nonClassicalArchitects = architects.filter(architect => !architect.classList.contains('classical'));
  
  return [classicalArchitects, nonClassicalArchitects];
};

export const getActive = () => {
  // Get all classical architects
  const [classicalArchitects] = getClassical();
  
  // Filter out the active classical architects based on the 'active' class
  const activeClassicalArchitects = classicalArchitects.filter(architect => architect.classList.contains('active'));
  
  // Filter out the non-active classical architects
  const nonActiveClassicalArchitects = classicalArchitects.filter(architect => !architect.classList.contains('active'));
  
  return [activeClassicalArchitects, nonActiveClassicalArchitects];
};

export const getBonannoPisano = () => {
  // Get all active classical architects
  const [activeClassicalArchitects] = getActive();
  
  // Find Bonanno Pisano by id
  const bonannoPisano = document.getElementById('BonannoPisano');
  
  // Filter out the remaining active classical architects
  const remainingArchitects = activeClassicalArchitects.filter(architect => architect.id !== 'BonannoPisano');
  
  return [bonannoPisano, remainingArchitects];
};
