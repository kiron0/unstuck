#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> from(n + 1);
    vector<vector<int>> inside(n + 1);
    for (int hall = 2; hall <= n; hall++) {
        cin >> from[hall];
        inside[from[hall]].push_back(hall);
    }

    vector<int> order, places(n + 1), depths(n + 1), waiting = {1};
    while (!waiting.empty()) {
        int hall = waiting.back();
        waiting.pop_back();
        places[hall] = order.size();
        order.push_back(hall);
        for (int next : inside[hall]) {
            depths[next] = depths[hall] + 1;
            waiting.push_back(next);
        }
    }

    vector<int> sizes(n + 1, 1);
    for (int i = n - 1; i > 0; i--) sizes[from[order[i]]] += sizes[order[i]];

    vector<int> from_front(n + 1), from_back(n + 1);
    for (int i = 0; i < n; i++) from_front[i + 1] = max(from_front[i], depths[order[i]]);
    for (int i = n - 1; i >= 0; i--) from_back[i] = max(from_back[i + 1], depths[order[i]]);

    for (int i = 0; i < q; i++) {
        int hall;
        cin >> hall;
        int place = places[hall];
        cout << (i ? " " : "") << max(from_front[place], from_back[place + sizes[hall]]);
    }
    cout << "\n";
}
