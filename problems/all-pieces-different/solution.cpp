#include <iostream>
#include <set>
#include <string>
using namespace std;

string word;
set<string> used_pieces;
size_t best = 0;

void cut(size_t start) {
    if (used_pieces.size() + word.size() - start <= best) return;
    if (start == word.size()) best = used_pieces.size();
    for (size_t end = start + 1; end <= word.size(); end++) {
        string piece = word.substr(start, end - start);
        if (!used_pieces.insert(piece).second) continue;
        cut(end);
        used_pieces.erase(piece);
    }
}

int main() {
    cin >> word;
    cut(0);
    cout << best << "\n";
}
