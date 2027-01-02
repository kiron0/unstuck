#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> reach(n + 1);
    for (int i = 0; i <= n; i++) {
        int range;
        cin >> range;
        int from = max(0, i - range);
        reach[from] = max(reach[from], i + range);
    }
    int heaters = 0, warm = 0, farthest = 0;
    for (int place = 0; place < n; place++) {
        farthest = max(farthest, reach[place]);
        if (place < warm) continue;
        if (farthest == warm) {
            cout << -1 << "\n";
            return 0;
        }
        warm = farthest;
        heaters++;
    }
    cout << heaters << "\n";
}
