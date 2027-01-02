#include <iostream>
#include <vector>
using namespace std;

int main() {
    long long k, m;
    cin >> k >> m;
    vector<int> wall(k);
    vector<vector<int>> table(k, vector<int>(k));
    for (int i = k - 1; i >= 0; i--) cin >> wall[i];
    for (int& stencil : table[0]) cin >> stencil;
    for (int i = 1; i < k; i++) table[i][i - 1] = (1 << 30) - 1;
    if (m <= k) {
        cout << wall[k - m] << "\n";
        return 0;
    }
    for (long long steps = m - k; steps > 0; steps /= 2) {
        if (steps % 2) {
            vector<int> next(k);
            for (int i = 0; i < k; i++) {
                for (int j = 0; j < k; j++) next[i] ^= table[i][j] & wall[j];
            }
            wall = next;
        }
        vector<vector<int>> square(k, vector<int>(k));
        for (int i = 0; i < k; i++) {
            for (int l = 0; l < k; l++) {
                for (int j = 0; j < k; j++) square[i][j] ^= table[i][l] & table[l][j];
            }
        }
        table = square;
    }
    cout << wall[0] << "\n";
}
