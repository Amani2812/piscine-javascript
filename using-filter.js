function filterShortStateName(obj) {
    return obj.filter(shortName => shortName.length < 7);
  }
  
function filterStartVowel(obj) {
    return obj.filter(vowel => /^[aeiouAEIOU]/i.test(vowel));
  }
  
function filter5Vowels(obj) {
    return obj.filter(vowels5 => (vowels5.match(/[aeiouAEIOU]/gi) || []).length >= 5);
  }
  
function filter1DistinctVowel(obj) {
    return obj.filter(filter => {
      const vowels = filter.match(/[aeiouAEIOU]/gi);
      return vowels && new Set(vowels.map(v => v.toUpperCase())).size === 1;
    });
  }
  
function multiFilter(obj) {
    return obj.filter(str => {
      return (
        str.capital.length >= 8 &&
        !/^[aeiouAEIOU]/i.test(str.name) &&
        /[aeiouAEIOU]/i.test(str.tag) &&
        str.region !== 'South'
      );
    });
  }