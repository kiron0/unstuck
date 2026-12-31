#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    queue<int> inside;
    while (n--) {
        int time;
        cin >> time;
        inside.push(time);
        while (inside.front() < time - w) inside.pop();
        cout << inside.size() << '\n';
    }
}
