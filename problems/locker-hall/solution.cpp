#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, a, b;
    cin >> n >> a >> b;

    vector<int> touches(n + 1);
    for (int student = a; student <= b; student++) {
        for (int locker = student; locker <= n; locker += student) touches[locker]++;
    }

    int best = max_element(touches.begin() + 1, touches.end()) - touches.begin();
    cout << best << ' ' << touches[best] << '\n';
}
