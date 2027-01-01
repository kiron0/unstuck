#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> before(n + 1);
    vector<int> after(n + 1), numbers(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        before[b].push_back(a);
        after[a]++;
    }

    priority_queue<int> waiting;
    for (int group = 1; group <= n; group++) {
        if (after[group] == 0) waiting.push(group);
    }
    for (int number = n; number > 0; number--) {
        int group = waiting.top();
        waiting.pop();
        numbers[group] = number;
        for (int other : before[group]) {
            if (--after[other] == 0) waiting.push(other);
        }
    }
    for (int i = 1; i <= n; i++) cout << (i > 1 ? " " : "") << numbers[i];
    cout << "\n";
}
