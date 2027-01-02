#include <iostream>
#include <vector>
using namespace std;

int main() {
    int h, w, n;
    cin >> h >> w >> n;
    int goal = h + w + 2 * n + 1;
    vector<vector<char>> link(goal + 1, vector<char>(goal + 1));
    for (int row = 1; row <= h; row++) link[0][row] = 1;
    for (int column = 1; column <= w; column++) link[h + column][goal] = 1;
    for (int i = 1; i <= n; i++) {
        int a, b, c, d, entry = h + w + i, exit = entry + n;
        cin >> a >> b >> c >> d;
        link[entry][exit] = 1;
        for (int row = a; row <= c; row++) link[row][entry] = 1;
        for (int column = b; column <= d; column++) link[exit][h + column] = 1;
    }
    for (int statues = 0;; statues++) {
        vector<int> before(goal + 1, -1), waiting{0};
        before[0] = 0;
        for (size_t i = 0; i < waiting.size(); i++) {
            for (int next = 1; next <= goal; next++) {
                if (before[next] == -1 && link[waiting[i]][next]) {
                    before[next] = waiting[i];
                    waiting.push_back(next);
                }
            }
        }
        if (before[goal] == -1) {
            cout << statues << "\n";
            return 0;
        }
        for (int point = goal; point != 0; point = before[point]) {
            link[before[point]][point] = 0;
            link[point][before[point]] = 1;
        }
    }
}
