#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, minutes, change;
    cin >> n >> m >> minutes >> change;
    vector<vector<int>> neighbours(n + 1);
    while (m--) {
        int a, b;
        cin >> a >> b;
        neighbours[a].push_back(b);
        neighbours[b].push_back(a);
    }
    vector<int> first(n + 1, -1), second(n + 1, -1);
    queue<pair<int, int>> waiting;
    first[1] = 0;
    waiting.push({1, 0});
    while (second[n] < 0) {
        auto [square, steps] = waiting.front();
        waiting.pop();
        for (int next : neighbours[square]) {
            if (first[next] < 0) first[next] = steps + 1;
            else if (second[next] < 0 && steps + 1 > first[next]) second[next] = steps + 1;
            else continue;
            waiting.push({next, steps + 1});
        }
    }
    long long clock = 0;
    for (int i = 0; i < second[n]; i++) {
        if (clock / change % 2 == 1) clock = (clock / change + 1) * change;
        clock += minutes;
    }
    cout << clock << "\n";
}
