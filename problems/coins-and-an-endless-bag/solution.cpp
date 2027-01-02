#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<vector<int>> lines(h + w - 1);
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < w; x++) {
            int coins;
            cin >> coins;
            lines[y + x].push_back(coins);
        }
    }
    int starts = 0;
    for (const vector<int>& line : lines) {
        int sum = 0;
        for (int coins : line) sum ^= coins;
        if (sum == 0) continue;
        for (int coins : line) starts += (coins ^ sum) < coins;
        break;
    }
    cout << starts << "\n";
}
