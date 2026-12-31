#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    size_t tickets;
    long long energy;
    cin >> n >> tickets >> energy;
    vector<int> heights(n);
    for (int &height : heights) cin >> height;

    priority_queue<int, vector<int>, greater<>> rides;
    int reached = 1;
    for (; reached < n; reached++) {
        int climb = heights[reached] - heights[reached - 1];
        if (climb <= 0) continue;
        rides.push(climb);
        if (rides.size() <= tickets) continue;
        energy -= rides.top();
        rides.pop();
        if (energy < 0) break;
    }
    cout << reached << '\n';
}
