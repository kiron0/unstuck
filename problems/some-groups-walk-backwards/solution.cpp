#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, done;
    cin >> n >> done;
    vector<int> behind(n + 1);
    for (int i = 1; i <= n; i++) cin >> behind[i];
    for (int size = 2; behind[done] != 0; size++) {
        int count = 0, end = done;
        while (count < size && behind[end] != 0) {
            end = behind[end];
            count++;
        }
        if (count % 2 == 1) {
            done = end;
            continue;
        }
        int start = behind[done], rest = behind[end];
        int front = rest;
        for (int person = start; person != rest;) {
            int next = behind[person];
            behind[person] = front;
            front = person;
            person = next;
        }
        behind[done] = front;
        done = start;
    }
    for (int i = 1; i <= n; i++) cout << behind[i] << (i < n ? " " : "\n");
}
