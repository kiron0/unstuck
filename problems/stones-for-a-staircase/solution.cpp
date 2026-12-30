#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    priority_queue<int> bends;
    long long cost = 0;
    for (int i = 0; i < n; i++) {
        int pile;
        cin >> pile;
        int goal = pile - i;
        bends.push(goal);
        bends.push(goal);
        cost += bends.top() - goal;
        bends.pop();
    }
    cout << cost << '\n';
}
