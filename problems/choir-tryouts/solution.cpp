#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    priority_queue<int, vector<int>, greater<int>> inside;
    priority_queue<int> outside;
    for (int i = 1; i <= n; i++) {
        int score;
        cin >> score;
        inside.push(score);
        outside.push(inside.top());
        inside.pop();
        if ((int)inside.size() < (i + 2) / 3) {
            inside.push(outside.top());
            outside.pop();
        }
        cout << inside.top() << (i < n ? ' ' : '\n');
    }
}
