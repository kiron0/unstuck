#include <bits/stdc++.h>
using namespace std;

struct Node {
    array<int, 26> next{};
    int name = 0;
};

int rows, columns;
vector<string> mosaic;
vector<Node> trie(1);
set<int> found;

void walk(int row, int column, int node) {
    if (row < 0 || row == rows || column < 0 || column == columns) return;
    char letter = mosaic[row][column];
    if (letter == '#') return;
    node = trie[node].next[letter - 'a'];
    if (!node) return;

    if (trie[node].name) {
        found.insert(trie[node].name);
        trie[node].name = 0;
    }
    mosaic[row][column] = '#';
    walk(row - 1, column, node);
    walk(row + 1, column, node);
    walk(row, column - 1, node);
    walk(row, column + 1, node);
    mosaic[row][column] = letter;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> rows >> columns >> n;
    mosaic.resize(rows);
    for (string& line : mosaic) cin >> line;
    for (int i = 1; i <= n; i++) {
        string name;
        cin >> name;
        int node = 0;
        for (char letter : name) {
            if (!trie[node].next[letter - 'a']) {
                trie[node].next[letter - 'a'] = trie.size();
                trie.emplace_back();
            }
            node = trie[node].next[letter - 'a'];
        }
        trie[node].name = i;
    }

    for (int row = 0; row < rows; row++) {
        for (int column = 0; column < columns; column++) walk(row, column, 0);
    }
    cout << found.size() << '\n';
    for (int name : found) cout << name << ' ';
    cout << '\n';
}
