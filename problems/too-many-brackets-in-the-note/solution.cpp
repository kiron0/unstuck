#include <iostream>
#include <set>
#include <string>
using namespace std;

string text;
set<string> results;

void visit(size_t place, const string& kept, int open, int open_to_go, int closed_to_go) {
    if (open_to_go < 0 || closed_to_go < 0 || open < 0) return;
    if (place == text.size()) {
        if (open == 0) results.insert(kept);
        return;
    }
    char letter = text[place];
    if (letter == '(') {
        visit(place + 1, kept, open, open_to_go - 1, closed_to_go);
        visit(place + 1, kept + letter, open + 1, open_to_go, closed_to_go);
    } else if (letter == ')') {
        visit(place + 1, kept, open, open_to_go, closed_to_go - 1);
        visit(place + 1, kept + letter, open - 1, open_to_go, closed_to_go);
    } else {
        visit(place + 1, kept + letter, open, open_to_go, closed_to_go);
    }
}

int main() {
    cin >> text;
    int open = 0, closed = 0;
    for (char letter : text) {
        if (letter == '(') open++;
        if (letter == ')') open > 0 ? open-- : closed++;
    }
    visit(0, "", 0, open, closed);
    cout << results.size() << "\n";
    for (const string& result : results) cout << result << "\n";
}
