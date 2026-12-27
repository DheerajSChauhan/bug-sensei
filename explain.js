const rules = [
  [/cannot find symbol/i, "Unknown Java symbol", "Java cannot resolve a name at this location.", "Check the symbol and location lines. Verify spelling, imports and scope."],
  [/NullPointerException|NullReferenceException/i, "Null reference", "An operation needs an object but received null.", "Inspect the first stack frame in your code. Initialize the object or handle the null case."],
  [/undeclared identifier|use of undeclared|undeclared \(first use|was not declared in this scope/i, "Undeclared identifier", "The compiler cannot see a declaration here.", "Check the scope and include the header that declares the name before using it."],
  [/implicit declaration of function/i, "Missing function prototype", "The compiler reached a call before seeing its declaration.", "Include the correct header or declare the function signature above the call."],
  [/no matching function for call|no viable overloaded/i, "No matching overload", "None of the available signatures accept these arguments.", "Compare the argument count and types with the candidate signatures in the compiler output."],
  [/undefined reference to|unresolved external symbol/i, "Missing definition", "The linker cannot find an implementation for a referenced symbol.", "Check that the definition matches its declaration and link the source file or library containing it."],
  [/CS0103|does not exist in the current context/i, "Name outside scope", "C# cannot resolve the name in this block.", "Check capitalization and move the declaration into a scope shared by its uses."],
  [/CS0246|type or namespace name .*could not be found/i, "Missing type or namespace", "The compiler cannot resolve a type or namespace.", "Check the using directive, project references and package restore."],
  [/declared and not used|imported and not used/i, "Unused Go declaration", "Go rejects unused local variables and imports.", "Remove the unused binding or use it. For intentionally discarded return values use the blank identifier."],
  [/nil pointer dereference/i, "Nil pointer", "A pointer has no object behind it.", "Check the first application frame and handle any returned error before dereferencing the pointer."],
  [/E0382|use of moved value|borrow of moved value/i, "Value already moved", "Ownership was transferred before the next use.", "Borrow the value if the receiver only needs to read it. Clone only if independent ownership is needed."],
  [/E0502|cannot borrow .* as mutable/i, "Conflicting borrows", "A mutable borrow overlaps another active borrow.", "Move the last read before the mutation or shorten the scope of the earlier borrow."],
  [/undefined variable/i, "Uninitialized variable", "A variable was read before it received a value.", "Check the variable name and initialize it on every path before reading it."],
  [/undefined array key|undefined index:/i, "Missing array key", "The requested key is absent.", "Check the input shape and use array_key_exists when null is a valid value."],
  [/NoMethodError|undefined method/i, "Unknown Ruby method", "The receiver does not respond to this method.", "Inspect its class and check whether a lookup unexpectedly returned nil."],
  [/uninitialized constant/i, "Missing Ruby constant", "Ruby cannot resolve the class or constant here.", "Check capitalization, the enclosing module and whether the defining file was loaded."],
  [/cannot read propert(?:y|ies) of (undefined|null)/i, "Missing value", "The value before the dot or bracket is missing.", "Check where it gets assigned. If missing data is expected, use optional chaining.", "user?.name ?? 'Guest'"],
  [/is not a function|object is not callable/i, "This value can't be called", "The expression before () isn't a function.", "Inspect the value and check the import. If it's a property, remove the parentheses.", "items.length  // instead of items.length()"],
  [/Cannot find name |is not defined|is undefined\b/i, "Unknown name", "The editor can't find a declaration for this name in the current scope.", "Check spelling and capitalization, then look for a missing import or a variable declared inside another function."],
  [/ModuleNotFoundError|No module named|Cannot find module|could not be resolved/i, "Missing module", "The import points to a module the current environment can't locate.", "Check the path and package name. For Python, verify the selected interpreter. For Node, check the project's dependencies."],
  [/is not assignable to type|incompatible types/i, "Types don't match", "The supplied value has a different type from the one expected.", "Compare the two types in the diagnostic. Convert the value only if the conversion makes sense.", "const label: string = String(count)"],
  [/does not exist on type|has no attribute|cannot access attribute/i, "Unknown property", "The object doesn't declare that field or method.", "Inspect the object's type and check the property spelling. For a list, you may need to select one item first."],
  [/unexpected indent|expected an indented block|IndentationError|TabError/i, "Indentation problem", "Python uses leading spaces to decide which statements belong together.", "Align related lines and indent the body of each block by four spaces. Avoid mixing tabs and spaces.", "if ready:\n    start()"],
  [/list index out of range|string index out of range/i, "Index outside the sequence", "There is no item at that position.", "Check the length before indexing. The first item is at 0.", "if items:\n    print(items[0])"],
  [/division by zero|divide by zero/i, "Zero divisor", "The denominator evaluated to zero.", "Decide what an empty input means before doing the division.", "if count != 0:\n    average = total / count"],
  [/unterminated string|unterminated template/i, "Unclosed text", "A string starts without a matching closing delimiter.", "Match the opening quote or backtick and check for a stray backslash before the closing quote."],
  [/unexpected token|invalid syntax|expected expression|['\x22].+['\x22] expected/i, "Syntax problem", "The parser couldn't continue at this point.", "Check the highlighted token and the previous line for missing commas, quotes or closing brackets."]
];
module.exports = function explain(message) {
  const rule = rules.find(([pattern]) => pattern.test(message));
  const [,title,reason,fix,example] = rule || [null,"Unrecognized error","There isn't a matching explanation yet.","Start with the first error in the file. Check the highlighted line and the line above it."];
  return {title,reason,fix,example,matched:!!rule};
};
