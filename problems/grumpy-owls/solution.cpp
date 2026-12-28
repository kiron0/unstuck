#include <bits/stdc++.h>
using namespace std;

vector<int> trees;

int place(size_t row, int columns, int left, int right) {
    if (row == trees.size()) return 1;
    int count = 0;
    for (int open = trees[row] & ~(columns | left | right); open; open &= open - 1) {
        int tree = open & -open;
        count += place(row + 1, columns | tree, (left | tree) << 1, (right | tree) >> 1);
    }
    return count;
}

int main() {
    int n;
    cin >> n;
    for (int row = 0; row < n; row++) {
        string line;
        cin >> line;
        int bits = 0;
        for (int i = 0; i < n; i++) bits |= (line[i] == 'T') << i;
        trees.push_back(bits);
    }

    cout << place(0, 0, 0, 0) << '\n';
}
