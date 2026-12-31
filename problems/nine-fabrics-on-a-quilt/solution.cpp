#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        array<int, 9> rows{}, columns{}, blocks{};
        bool fine = true;
        for (int row = 0; row < 9; row++) {
            string line;
            cin >> line;
            for (int column = 0; column < 9; column++) {
                if (line[column] == '.') continue;
                int bit = 1 << (line[column] - '1');
                int block = row / 3 * 3 + column / 3;
                if ((rows[row] | columns[column] | blocks[block]) & bit) fine = false;
                rows[row] |= bit;
                columns[column] |= bit;
                blocks[block] |= bit;
            }
        }
        cout << (fine ? "fine" : "clash") << '\n';
    }
}
