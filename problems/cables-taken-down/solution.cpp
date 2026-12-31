#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> diary(n - 2), cables(n + 1, 1);
    for (int &other : diary) {
        cin >> other;
        cables[other]++;
    }

    int pointer = 1;
    while (cables[pointer] != 1) pointer++;
    int next = pointer;
    for (int other : diary) {
        cout << next << ' ' << other << '\n';
        cables[next]--;
        cables[other]--;
        if (cables[other] == 1 && other < pointer) {
            next = other;
        } else {
            while (cables[pointer] != 1) pointer++;
            next = pointer;
        }
    }
    cout << next << ' ' << n << '\n';
}
