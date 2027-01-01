#include <array>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

vector<array<int, 26>> branches(1);
vector<bool> complete(1);

void add(const string& start) {
    int place = 0;
    for (char letter : start) {
        int next = branches[place][letter - 'a'];
        if (next == 0) {
            next = branches.size();
            branches[place][letter - 'a'] = next;
            branches.push_back({});
            complete.push_back(false);
        }
        place = next;
        if (complete[place]) return;
    }
    complete[place] = true;
}

string shorten(const string& word) {
    int place = 0;
    for (size_t i = 0; i < word.size(); i++) {
        place = branches[place][word[i] - 'a'];
        if (place == 0) return word;
        if (complete[place]) return word.substr(0, i + 1);
    }
    return word;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    string text;
    for (int i = 0; i < n; i++) {
        cin >> text;
        add(text);
    }
    for (int i = 0; i < m; i++) {
        cin >> text;
        cout << (i ? " " : "") << shorten(text);
    }
    cout << "\n";
}
