export function getElements(selector1, selector2) {
    return [Array.from(document.querySelectorAll(selector1)), Array.from(document.querySelectorAll(selector2))];
  }
  
  export const getArchitects = () => getElements('a', 'span');
  export const getClassical = () => getElements('.classical', 'a:not(.classical)');
  export const getActive = () => getElements('.classical.active', 'a.classical:not(.active)');
  export const getBonannoPisano = () => getElements('#BonannoPisano', 'a:not(#BonannoPisano)');