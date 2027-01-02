#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> arrival(n), direction(n), passed(n);
    for (int& second : arrival) cin >> second;
    for (int& side : direction) cin >> side;
    queue<int> lines[2];
    int next = 0, last = 1, time = 0;
    for (int done = 0; done < n;) {
        while (next < n && arrival[next] <= time) {
            lines[direction[next]].push(next);
            next++;
        }
        if (lines[0].empty() && lines[1].empty()) {
            time = arrival[next];
            last = 1;
            continue;
        }
        if (lines[last].empty()) last = 1 - last;
        passed[lines[last].front()] = time++;
        lines[last].pop();
        done++;
    }
    for (int i = 0; i < n; i++) cout << passed[i] << (i + 1 < n ? " " : "\n");
}
