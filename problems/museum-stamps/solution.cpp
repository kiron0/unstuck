#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long money;
    cin >> n >> money;

    priority_queue<int, vector<int>, greater<int>> visits;
    while (n--) {
        int change;
        cin >> change;
        money += change;
        visits.push(change);
        if (money < 0) {
            money -= visits.top();
            visits.pop();
        }
    }

    cout << visits.size() << '\n';
}
